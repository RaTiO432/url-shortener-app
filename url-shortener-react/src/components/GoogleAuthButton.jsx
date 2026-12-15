import React from "react";
import { FcGoogle } from "react-icons/fc";

const GoogleAuthButton = () => {
    const handleGoogleLogin = () => {
        // Full browser navigation is required so Spring Security can redirect to Google's consent screen.
        window.location.href = `${import.meta.env.VITE_BACKEND_URL}/oauth2/authorization/google`;
    };

    return (
        <>
            <div className="flex items-center my-4">
                <div className="flex-grow border-t border-slate-300" />
                <span className="px-3 text-xs uppercase text-slate-500 font-medium">or</span>
                <div className="flex-grow border-t border-slate-300" />
            </div>

            <button
                type="button"
                onClick={handleGoogleLogin}
                className="w-full py-2 border border-slate-300 rounded-sm flex items-center justify-center gap-2 font-semibold text-slate-700 hover:bg-slate-50 transition-colors duration-100"
            >
                <FcGoogle className="text-xl" />
                <span>Continue with Google</span>
            </button>
        </>
    );
};

export default GoogleAuthButton;
