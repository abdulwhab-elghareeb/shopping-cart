import { useState } from "react";
import { Moon, Sun } from "lucide-react";
import styles from "./ThemeToggler.module.css";

export default function ThemeToggler() {
  const prefersDarkTheme = window.matchMedia("(prefers-color-schema: dark)");
  const [isDarkTheme, setIsDarkTheme] = useState(prefersDarkTheme.matches);

  const icon = isDarkTheme ? <Moon size={30} /> : <Sun size={30} />;
  const theme = isDarkTheme ? "dark" : "light";
  return (
    <button
      className={styles.toggler}
      data-theme={theme}
      id="theme-toggler"
      aria-label={`${theme} theme`}
      onClick={() =>
        document.startViewTransition(() => setIsDarkTheme(!isDarkTheme))
      }
    >
      {icon}
    </button>
  );
}
