import { FiAlertTriangle } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import Button from "../components/ui/Button";
import { useStoreContext } from "../contextApi/ContextApi";

const ErrorPage = ({ message }) => {
  const navigate = useNavigate();
  const { token } = useStoreContext();

  return (
    <div className="flex-1 bg-canvas flex items-center justify-center px-4 py-6">
      <div className="max-w-md w-full bg-surface border border-borderSubtle rounded-xl p-8 text-center space-y-4">
        <span className="w-12 h-12 rounded-full bg-red-50 text-danger mx-auto flex items-center justify-center">
          <FiAlertTriangle className="text-xl" />
        </span>

        <h1 className="font-display text-xl font-bold text-ink">
          Something went wrong
        </h1>

        <p className="text-sm text-inkMuted">
          {message || "An unexpected error occurred while loading this page."}
        </p>

        <div className="flex items-center justify-center gap-2 pt-2">
          <Button variant="primary" size="md" onClick={() => navigate("/")}>
            Go home
          </Button>
          {token && (
            <Button
              variant="secondary"
              size="md"
              onClick={() => navigate("/dashboard")}
            >
              Dashboard
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ErrorPage;
