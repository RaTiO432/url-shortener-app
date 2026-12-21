import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import {
  FiArrowRight,
  FiBarChart2,
  FiLink2,
  FiShield,
  FiZap,
} from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import Button from "../components/ui/Button";
import { useStoreContext } from "../contextApi/ContextApi";

const HERO_PHRASES = [
  "every click.",
  "daily trends.",
  "link growth.",
];

const FEATURES = [
  {
    icon: FiLink2,
    title: "Collision-free Base62 links",
    description:
      "Every long URL is encoded into a crisp 6-character Base62 code with zero random collisions.",
  },
  {
    icon: FiBarChart2,
    title: "Actionable click analytics",
    description:
      "Track daily click trends across your entire account or inspect individual link performance.",
  },
  {
    icon: FiZap,
    title: "Fast cached redirects",
    description:
      "Redis-backed lookups serve redirects rapidly while click events record asynchronously.",
  },
  {
    icon: FiShield,
    title: "Secure account ownership",
    description:
      "Sign in with email or Google OAuth2. Only you can view analytics or delete your links.",
  },
];

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Paste any long destination URL",
    detail: "Supports full web links up to 2,048 characters.",
  },
  {
    step: "02",
    title: "Get a clean Linklet short URL",
    detail: "Deterministic Base62 shortcode copied to your clipboard in one click.",
  },
  {
    step: "03",
    title: "Track clicks across custom dates",
    detail: "Monitor overall trends on your dashboard or drill into single links.",
  },
];

const LandingPage = () => {
  const navigate = useNavigate();
  const { token } = useStoreContext();
  const [phraseIndex, setPhraseIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % HERO_PHRASES.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const handlePrimaryAction = () => {
    navigate(token ? "/dashboard" : "/register");
  };

  return (
    <div className="bg-canvas">
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-brand text-xs font-medium"
            >
              Simple link management for modern teams
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.08 }}
              className="font-display font-bold text-3xl sm:text-5xl tracking-tight text-ink leading-[1.14]"
            >
              <span className="block">Shorten links cleanly.</span>
              <span className="block mt-1">
                Track{" "}
                <span className="inline-block min-w-[10ch] align-bottom">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={HERO_PHRASES[phraseIndex]}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.28 }}
                      className="inline-block text-brand"
                    >
                      {HERO_PHRASES[phraseIndex]}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.16 }}
              className="text-base text-inkMuted leading-relaxed max-w-xl"
            >
              Linklet turns long, messy URLs into crisp, memorable short links
              with fast redirects and clear daily analytics, without visual
              clutter.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.24 }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <Button variant="primary" size="lg" onClick={handlePrimaryAction}>
                <span>{token ? "Go to Dashboard" : "Get started free"}</span>
                <FiArrowRight />
              </Button>
              {token ? (
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => navigate("/links")}
                >
                  Manage my links
                </Button>
              ) : (
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => navigate("/about")}
                >
                  Learn more
                </Button>
              )}
            </motion.div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-surface border border-borderSubtle rounded-xl p-6 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-inkSubtle">
                How Linklet works
              </p>
              <div className="space-y-4">
                {WORKFLOW_STEPS.map((item, index) => (
                  <motion.div
                    key={item.step}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: 0.12 + index * 0.1 }}
                    className="flex items-start gap-3.5 p-3.5 rounded-lg bg-canvas border border-borderSubtle"
                  >
                    <span className="font-mono text-xs font-semibold text-brand bg-indigo-50 border border-indigo-200 rounded-md px-2 py-1 shrink-0">
                      {item.step}
                    </span>
                    <div>
                      <h2 className="text-sm font-semibold text-ink">
                        {item.title}
                      </h2>
                      <p className="text-xs text-inkMuted mt-0.5 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-borderSubtle bg-surface">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
          <div className="max-w-2xl mb-10">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink">
              Everything you need, nothing you do not
            </h2>
            <p className="text-sm text-inkMuted mt-2">
              Designed for speed and clarity from link creation to click
              reporting.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="bg-canvas border border-borderSubtle rounded-xl p-5 space-y-3"
                >
                  <span className="w-9 h-9 rounded-lg bg-surface border border-borderSubtle text-brand flex items-center justify-center">
                    <Icon className="text-base" />
                  </span>
                  <h3 className="text-sm font-semibold text-ink">
                    {feature.title}
                  </h3>
                  <p className="text-xs text-inkMuted leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
