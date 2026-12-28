import daisyui from "daisyui";

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#0C6B62",
          dark: "#084F49",
          amber: "#F4B544",
          canvas: "#F7F8F5",
          ink: "#182321",
          muted: "#61706D",
          line: "#E3E9E6",
        },
      },
      fontFamily: {
        sans: ["Inter", '"Noto Sans Bengali"', "sans-serif"],
      },
      boxShadow: {
        soft: "0 8px 28px rgba(24, 35, 33, 0.06)",
      },
    },
  },
  plugins: [daisyui],
  daisyui: {
    themes: [
      {
        ridebd: {
          primary: "#0C6B62",
          "primary-content": "#FFFFFF",
          secondary: "#F4B544",
          "secondary-content": "#182321",
          accent: "#084F49",
          neutral: "#182321",
          "base-100": "#FFFFFF",
          "base-200": "#F7F8F5",
          "base-300": "#E3E9E6",
          "base-content": "#182321",
          info: "#0C6B62",
          success: "#247A54",
          warning: "#9A6700",
          error: "#B42318",
        },
      },
    ],
  },
};
