
import {
    createContext,
    useContext,
    useState,
    type ReactNode,
  } from "react";
  
  import type { PartyTheme } from "./types";
  import { rspTheme } from "./rsp";
  import { rppTheme } from "./rpp";
  
  type ThemeName = "rsp" | "rpp";
  
  interface ThemeContextType {
    themeName: ThemeName;
    theme: PartyTheme;
    setThemeName: (name: ThemeName) => void;
  }
  
  const ThemeContext = createContext<ThemeContextType | undefined>(
    undefined
  );
  
  interface ThemeProviderProps {
    children: ReactNode;
    initialTheme?: ThemeName;
  }
  
  export function ThemeProvider({
    children,
    initialTheme = "rsp",
  }: ThemeProviderProps) {
    const [themeName, setThemeName] = useState<ThemeName>(
      initialTheme
    );
  
    const theme = themeName === "rsp" ? rspTheme : rppTheme;
  
    return (
      <ThemeContext.Provider
        value={{
          themeName,
          theme,
          setThemeName,
        }}
      >
        <div data-theme={themeName}>
          {children}
        </div>
      </ThemeContext.Provider>
    );
  }
  
  export function useTheme() {
    const context = useContext(ThemeContext);
  
    if (!context) {
      throw new Error(
        "useTheme must be used inside ThemeProvider"
      );
    }
  
    return context;
  }
  