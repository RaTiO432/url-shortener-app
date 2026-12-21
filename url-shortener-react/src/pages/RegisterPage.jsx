import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/api";
import GoogleAuthButton from "../components/auth/GoogleAuthButton";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";

const RegisterPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      username: "",
      email: "",
      password: "",
    },
    mode: "onTouched",
  });

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await api.post("/api/auth/public/register", {
        username: data.username.trim(),
        email: data.email.trim(),
        password: data.password,
      });
      toast.success("Account created! Please sign in.");
      reset();
      navigate("/login");
    } catch (error) {
      const status = error.response?.status;
      if (status === 409) {
        toast.error(
          error.response?.data?.message ||
            "Username or email is already registered."
        );
      } else if (status === 400) {
        toast.error(
          error.response?.data?.message ||
            "Please enter a valid username, email, and password."
        );
      } else if (!error.response) {
        toast.error("Cannot reach server. Please check if backend is running.");
      } else {
        toast.error(
          error.response?.data?.message ||
            "Registration failed. Please try again."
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
            Create your Linklet account
          </h1>
          <p className="text-sm text-inkMuted mt-1">
            Start shortening links and tracking clicks in seconds.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Username"
            id="username"
            type="text"
            placeholder="Choose a username"
            register={register}
            validation={{
              required: "Username is required",
              minLength: {
                value: 3,
                message: "Username must be at least 3 characters",
              },
              maxLength: {
                value: 50,
                message: "Username must not exceed 50 characters",
              },
            }}
            error={errors.username?.message}
          />

          <Input
            label="Email"
            id="email"
            type="email"
            placeholder="you@example.com"
            register={register}
            validation={{
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Please provide a valid email address",
              },
            }}
            error={errors.email?.message}
          />

          <Input
            label="Password"
            id="password"
            type="password"
            placeholder="Minimum 6 characters"
            register={register}
            validation={{
              required: "Password is required",
              minLength: {
                value: 6,
                message: "Password must be at least 6 characters",
              },
              maxLength: {
                value: 100,
                message: "Password must not exceed 100 characters",
              },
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
            {loading ? "Creating account..." : "Create account"}
          </Button>
        </form>

        <GoogleAuthButton />

        <p className="text-center text-xs text-inkMuted">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-brand hover:text-brandHover"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
