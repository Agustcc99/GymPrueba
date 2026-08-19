/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      // Paleta de marca. Los valores viven en src/styles/kronos.css (:root)
      // para que CSS propio y utilidades de Tailwind compartan una sola fuente.
      colors: {
        obsidian: "var(--obsidian)",
        graphite: "var(--graphite)",
        steel: "var(--steel)",
        crimson: "var(--crimson)",
        blood: "var(--blood)",
        chalk: "var(--chalk)",
        ash: "var(--ash)",
        smoke: "var(--smoke)",
        dust: "var(--dust)",
      },
      fontFamily: {
        display: ["Anton", "Impact", "sans-serif"],
        sans: ["Barlow", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        eyebrow: "0.34em",
        label: "0.2em",
      },
      boxShadow: {
        ember: "0 0 0 1px var(--crimson), 0 0 28px rgba(255,30,30,.45), inset 0 0 24px rgba(255,30,30,.12)",
        "ember-solid": "0 0 34px rgba(255,30,30,.6)",
        plan: "0 0 46px rgba(255,30,30,.16), inset 0 0 40px rgba(255,30,30,.05)",
        inset_filter: "inset 0 0 18px rgba(255,30,30,.14)",
      },
      keyframes: {
        kFadeUp: {
          from: { opacity: "0", transform: "translateY(26px)" },
          to: { opacity: "1", transform: "none" },
        },
        kPulse: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.28" },
        },
      },
      animation: {
        "fade-up": "kFadeUp .9s cubic-bezier(.16,1,.3,1) forwards",
        "pulse-tick": "kPulse 1.8s ease-in-out infinite",
      },
      transitionTimingFunction: {
        kronos: "cubic-bezier(.16,1,.3,1)",
      },
    },
  },
  plugins: [],
};
