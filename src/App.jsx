import React, { useLayoutEffect, useState } from "react";
import Sidebar from "./Components/sidebar/Sidebar";
import Main from "./Components/main/Main";

const App = () => {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem("theme");
      return saved ?? "light";
    } catch (e) {
      console.warn("localStorage unavailable:", e);
      return "light";
    }
  });

  // Apply theme synchronously before paint
  useLayoutEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    // debug
    console.debug("[theme applied]", theme);
  }, [theme]);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    try {
      localStorage.setItem("theme", newTheme);
    } catch (e) {
      console.warn("localStorage set failed:", e);
    }
    console.debug("[toggle clicked] newTheme =", newTheme);
  };

  return (
    <>
      <button
        onClick={toggleTheme}
        className="theme-btn"
        aria-pressed={theme === "dark"}
        aria-label="Toggle theme"
      >
        {theme === "light" ? "🌙" : "☀️"}
      </button>

      <Sidebar />
      <Main />
    </>
  );
};

export default App;
