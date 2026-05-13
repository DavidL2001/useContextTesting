import React, { createContext, useContext, useState, useEffect } from "react";

const ThemeContext = createContext();

const themes = {
  light: {
    background: "#eee",
    color: "#111",
  },
  dark: {
    background: "#111",
    color: "#eee",
  },
  ocean: {
    background: "#0f172a",
    color: "#38bdf8",
  },
  forest: {
    background: "#052e11",
    color: "#86efac",
  },
  sunset: {
    background: "#2b1b17",
    color: "#fb7185",
  },
};

export const ThemeProvider = ({ children }) => {
  const [themeName, setThemeName] = useState(() => {
    const saved = localStorage.getItem("theme");
    return saved || "light";
  });
  useEffect(() => {
    localStorage.setItem("theme", themeName);
  }, [themeName]);

  const toggleTheme = () => {
    const themeNames = Object.keys(themes);
const currentIndex = themeNames.indexOf(themeName);
    const nextIndex = (currentIndex + 1) % themeNames.length;
    setThemeName(themeNames[nextIndex]);
  };

  return React.createElement(


    ThemeContext.Provider,
    {
      value: {
        themeName,
        theme: themes[themeName],
        toggleTheme,
      },},
    children
  );
};

export const useTheme = () => useContext(ThemeContext);
