import {
  FiBarChart2,
  FiDatabase,
  FiLock,
  FiZap,
} from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import Button from "../components/ui/Button";
import { useStoreContext } from "../contextApi/ContextApi";

const HIGHLIGHTS = [
  {
    icon: FiZap,
    title: "Scrambled Base62 shortcodes",
    description:
      "Short codes are deterministically encoded from database IDs into 6-character Base62 strings so links stay compact and collision-free.",
  },
  {
    icon: FiDatabase,
    title: "Redis caching & async tracking",
    description:
      "Frequently visited links resolve straight from Redis while click increments and timestamps are persisted asynchronously.",
  },
  {
    icon: FiBarChart2,
    title: "Account & per-link analytics",
    description:
      "Inspect combined daily clicks across your workspace or expand any individual link to review its daily traffic breakdown.",
  },
  {
    icon: FiLock,
    title: "JWT & Google OAuth2 security",
    description:
      "Create an account with email and password or continue with Google. Analytics and link deletion are protected by ownership checks.",
  },
];

const AboutPage = () => {
  const navigate = useNavigate();
  const { token } = useStoreContext();

  return (
    <div className="flex-1 bg-canvas">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
        <div className="space-y-3">
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-ink">
            About Linklet
          </h1>
          <p className="text-sm sm:text-base text-inkMuted leading-relaxed max-w-2xl">
            Linklet is a focused URL shortener and click analytics workspace
            built with React, Spring Boot, PostgreSQL, and Redis. It keeps link
            creation fast and gives you clear visibility into how your shared
            links perform over time.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-surface border border-borderSubtle rounded-xl p-6 space-y-3"
              >
                <span className="w-9 h-9 rounded-lg bg-indigo-50 text-brand flex items-center justify-center">
                  <Icon className="text-base" />
                </span>
                <h2 className="text-base font-semibold text-ink">
                  {item.title}
                </h2>
                <p className="text-xs sm:text-sm text-inkMuted leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="bg-surface border border-borderSubtle rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-semibold text-ink">
              Ready to shorten your first link?
            </h3>
            <p className="text-xs text-inkMuted mt-1">
              Jump into your dashboard or create a free account in seconds.
            </p>
          </div>
          <Button
            variant="primary"
            size="md"
            onClick={() => navigate(token ? "/dashboard" : "/register")}
          >
            {token ? "Open Dashboard" : "Create Account"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
