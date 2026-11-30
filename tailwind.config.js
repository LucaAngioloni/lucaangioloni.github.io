module.exports = {
  content: [
    "./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}",
    "./public/js/*.js",
  ],
  theme: {
    extend: {},
    fontFamily: {
      sans: [
        "Open Sans, Inter, Roboto, Oxygen, Fira Sans, Helvetica Neue, sans-serif",
      ],
      serif: ["serif"],
    },
  },
  plugins: [],
  darkMode: "class",
};
