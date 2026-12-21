import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import api from "../api/api";
import GoogleAuthButton from "../components/auth/GoogleAuthButton";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import { useStoreContext } from "../contextApi/ContextApi";

const LoginPage = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [loading, setLoading] = useState(false);
  const { setToken } = useStoreContext();

  useEffect(() => {
    if (searchParams.get("error")) {
      toast.error("Google login failed. Please try again.", {
        id: "oauth2-login-error",
      });
      setSearchParams({}, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      username: "",
      password: "",
    },
    mode: "onTouched",
  });

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const response = await api.post("/api/auth/public/login", {
        username: data.username.trim(),
        password: data.password,
      });
      const jwt = response.data.token;
      localStorage.setItem("JWT_TOKEN", JSON.stringify(jwt));
      setToken(jwt);
      toast.success("Welcome back!");
      reset();
      navigate("/dashboard");
    } catch (error) {
      const status = error.response?.status;
      if (status === 401) {
        toast.error("Invalid username or password.");
      } else if (!error.response) {
        toast.error("Cannot reach server. Please check if backend is running.");
      } else {
        toast.error(
          error.response?.data?.message || "Sign in failed. Please try again."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 bg-canvas flex items-center justify-center px-4 py-6">
      <div className="w-full max-w-md bg-surface border border-borderSubtle rounded-xl shadow-sm p-7 space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink">
            Sign in to Linklet
          </h1>
          <p className="text-sm text-inkMuted mt-1">
            Manage your short links and real-time click analytics.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Username"
            id="username"
            type="text"
            placeholder="Enter your username"
            register={register}
            validation={{
              required: "Username is required",
            }}
            error={errors.username?.message}
          />

          <Input
            label="Password"
            id="password"
            type="password"
            placeholder="Enter your password"
            register={register}
            validation={{
              required: "Password is required",
            }}
            error={errors.password?.message}
          />

          <Button
            type="submit"
            variant="primary"
            size="lg"
            disabled={loading}
            className="w-full"
          >
            {loading ? "Signing in..." : "Sign in"}
          </Button>
        </form>

        <GoogleAuthButton />

        <p className="text-center text-xs text-inkMuted">
          New to Linklet?{" "}
          <Link
            to="/register"
            className="font-semibold text-brand hover:text-brandHover"
          >
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
