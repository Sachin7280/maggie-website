import React, { createContext, useContext, useState, ReactNode } from "react";
import { themes } from "../themes";
import { AppTheme } from "../types";

interface ThemeContextType {
  activeTheme: AppTheme;
  setThemeIndex: (index: number) => void;
  themeIndex: number;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [themeIndex, setThemeIndex] = useState(0);

  const activeTheme = themes[themeIndex];

  return (
    <ThemeContext.Provider value={{ activeTheme, setThemeIndex, themeIndex }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};
