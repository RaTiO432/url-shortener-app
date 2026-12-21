import { FcGoogle } from "react-icons/fc";
import Button from "../ui/Button";

const GoogleAuthButton = () => {
  const handleGoogleLogin = () => {
    window.location.href = `${import.meta.env.VITE_BACKEND_URL}/oauth2/authorization/google`;
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="flex-1 h-px bg-borderSubtle" />
        <span className="text-[11px] uppercase tracking-wider text-inkSubtle font-medium">
          or
        </span>
        <div className="flex-1 h-px bg-borderSubtle" />
      </div>

      <Button
        variant="secondary"
        size="md"
        className="w-full py-2.5"
        onClick={handleGoogleLogin}
      >
        <FcGoogle className="text-lg" />
        <span>Continue with Google</span>
      </Button>
    </div>
  );
};

export default GoogleAuthButton;
