import React, { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import { useStoreContext } from "../contextApi/ContextApi";
import Loader from "./Loader";

const OAuth2RedirectHandler = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const { setToken } = useStoreContext();

    useEffect(() => {
        const token = searchParams.get("token");

        if (token) {
            localStorage.setItem("JWT_TOKEN", JSON.stringify(token));
            setToken(token);
            toast.success("Login Successful!", { id: "oauth2-success" });
            navigate("/dashboard", { replace: true });
        } else {
            toast.error("Google login failed. Please try again.", { id: "oauth2-error" });
            navigate("/login", { replace: true });
        }
    }, [searchParams, navigate, setToken]);

    return <Loader />;
};

export default OAuth2RedirectHandler;
