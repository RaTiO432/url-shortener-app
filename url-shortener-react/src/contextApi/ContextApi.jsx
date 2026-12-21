import { createContext, useCallback, useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useQueryClient } from "react-query";

const ContextApi = createContext();

function isTokenExpired(token) {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return true;
    const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    const payload = JSON.parse(atob(base64));
    if (!payload.exp) return false;
    return payload.exp * 1000 <= Date.now();
  } catch {
    return true;
  }
}

function readStoredToken() {
  const raw = localStorage.getItem("JWT_TOKEN");
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || isTokenExpired(parsed)) {
      localStorage.removeItem("JWT_TOKEN");
      return null;
    }
    return parsed;
  } catch {
    localStorage.removeItem("JWT_TOKEN");
    return null;
  }
}

export const ContextProvider = ({ children }) => {
  const queryClient = useQueryClient();
  const [token, setToken] = useState(readStoredToken);

  const logout = useCallback(() => {
    localStorage.removeItem("JWT_TOKEN");
    setToken(null);
    queryClient.clear();
  }, [queryClient]);

  useEffect(() => {
    const handleUnauthorized = () => {
      setToken(null);
      queryClient.clear();
      toast.error("Session expired. Please sign in again.", {
        id: "session-expired",
      });
    };

    window.addEventListener("auth:unauthorized", handleUnauthorized);
    return () => window.removeEventListener("auth:unauthorized", handleUnauthorized);
  }, [queryClient]);

  return (
    <ContextApi.Provider value={{ token, setToken, logout }}>
      {children}
    </ContextApi.Provider>
  );
};

export const useStoreContext = () => {
  return useContext(ContextApi);
};
