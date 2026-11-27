
import { useTheme } from "../../themes/ThemeProvider";
import Button from "./Button";

export default function ThemeSwitcher() {
  const { themeName, setThemeName } = useTheme();

  return (
    <div className="theme-switcher">
      <span>Preview design system:</span>

      <Button
        variant={themeName === "rsp" ? "primary" : "outline"}
        onClick={() => setThemeName("rsp")}
      >
        RSP
      </Button>

      <Button
        variant={themeName === "rpp" ? "primary" : "outline"}
        onClick={() => setThemeName("rpp")}
      >
        RPP
      </Button>
    </div>
  );
}
