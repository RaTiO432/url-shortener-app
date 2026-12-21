export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#F8FAFC",
        surface: "#FFFFFF",
        ink: "#0F172A",
        inkMuted: "#475569",
        inkSubtle: "#94A3B8",
        brand: "#4F46E5",
        brandHover: "#4338CA",
        primaryBtn: "#111827",
        primaryBtnHover: "#1F2937",
        borderSubtle: "#E2E8F0",
        borderInput: "#CBD5E1",
        success: "#10B981",
        warning: "#F59E0B",
        danger: "#EF4444",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Plus Jakarta Sans", "Inter", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};
