import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { ThemeContext } from "./theme.context";

type Theme = "light" | "dark";

export const ThemeProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const transitionTimeout = useRef<number | undefined>(undefined);
  const [theme, setTheme] = useState<Theme>(() => {
    return (
      (localStorage.getItem("theme") as Theme) ||
      (window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light")
    );
  });

  useEffect(() => {
      console.log(theme);
    document.documentElement.classList.toggle(
      "dark",
      theme === "dark"
    );

    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    const root = document.documentElement;
    const nextTheme = theme === "light" ? "dark" : "light";
    const updateTheme = () => {
      root.classList.toggle("dark", nextTheme === "dark");
      flushSync(() => setTheme(nextTheme));
    };

    const documentWithViewTransitions = document as Document & {
      startViewTransition?: (callback: () => void) => unknown;
    };

    if (documentWithViewTransitions.startViewTransition) {
      documentWithViewTransitions.startViewTransition(updateTheme);
      return;
    }

    root.classList.add("theme-transition");
    window.clearTimeout(transitionTimeout.current);
    window.requestAnimationFrame(updateTheme);

    transitionTimeout.current = window.setTimeout(() => {
      root.classList.remove("theme-transition");
    }, 300);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
