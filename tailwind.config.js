/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  safelist: ["material-symbols-outlined"],
  theme: {
    extend: {
       colors: {
        g: {
          light: {
            bg: "#ffffff",      // پس‌زمینه لایت
            text: "#202124",    // متن لایت
            link: "#1a73e8",    // لینک لایت
            border: "#dadce0",  // مرز لایت
            card: "#ffffff",    // کارت لایت
          },
          dark: {
            bg: "#202124",      // پس‌زمینه دارک
            text: "#e8eaed",    // متن دارک
            link: "#8ab4f8",    // لینک دارک
            border: "#3c4043",  // مرز دارک
            card: "#303134",    // کارت دارک
          },
        },
      },
      // اگه Inter رو با next/font آوردی بهتره از متغیرش استفاده کنی:
      fontFamily: { sans: ["var(--font-sans)", "ui-sans-serif", "system-ui"] },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};