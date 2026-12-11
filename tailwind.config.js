/** Build-time config replacing the runtime Tailwind CDN config that was inline in index.html. */
module.exports = {
  content: ["./index.html", "./app.js"],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: "#b5f818", hover: "#9ee000", dark: "#121212" },
        secondary: { DEFAULT: "#e7b34e", hover: "#d49d37" }
      }
    }
  }
};
