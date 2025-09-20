/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx,vue,svelte,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "Noto Sans",
        ],
        display: ["Poppins", "Inter", "ui-sans-serif", "system-ui"],
      },
      colors: {
        background: {
          DEFAULT: "#F2F2F2",
          subtle: "#F5F5F5",
        },
        surface: {
          DEFAULT: "#FFFFFF",
          muted: "#F5F5F5",
        },
        text: {
          DEFAULT: "#2E2E2E",
          secondary: "#6B6B6B",
          muted: "#9E9E9E",
        },
        border: {
          DEFAULT: "#E6E6E6",
        },
        gray: {
          900: "#1E1E1E",
          800: "#2E2E2E",
          700: "#4A4A4A",
          600: "#6B6B6B",
          500: "#8E8E8E",
          400: "#B3B3B3",
          300: "#D4D4D4",
          200: "#E6E6E6",
          100: "#F2F2F2",
          50: "#FAFAFA",
        },
      },
      boxShadow: {
        card: "0 6px 24px rgba(0,0,0,0.06)",
      },
      borderRadius: {
        card: "24px",
        pill: "9999px",
      },
    },
  },
};
