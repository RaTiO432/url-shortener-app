import { useEffect } from "react";
import toast from "react-hot-toast";
import { useNavigate, useSearchParams } from "react-router-dom";
import Loader from "../components/ui/Loader";
import { useStoreContext } from "../contextApi/ContextApi";

const OAuth2RedirectHandler = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { setToken } = useStoreContext();

  useEffect(() => {
    const token = searchParams.get("token");

    if (token) {
      localStorage.setItem("JWT_TOKEN", JSON.stringify(token));
      setToken(token);
      toast.success("Signed in with Google", { id: "oauth2-success" });
      navigate("/dashboard", { replace: true });
    } else {
      toast.error("Google login failed. Please try again.", {
        id: "oauth2-error",
      });
      navigate("/login", { replace: true });
    }
  }, [searchParams, navigate, setToken]);

  return <Loader label="Completing Google sign-in..." />;
};

export default OAuth2RedirectHandler;
