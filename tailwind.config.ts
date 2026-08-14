// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: "#FC4747", // Vibrant Red/Coral
          hover: "#FF6B6B",
        },
        dark: {
          bg: "#10141E", // Deepest Navy (Main canvas)
          surface: "#161D2F", // Slate Blue (Sidebar / Containers)
        },
        muted: {
          DEFAULT: "#5A698F", // Soft Grayish Blue (Inactive states & secondary text)
        },
      },
    },
  },
};
