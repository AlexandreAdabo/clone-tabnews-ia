"use client";

import { useEffect, useState } from "react";

const options = [
  { value: "light", label: "Claro" },
  { value: "dark", label: "Escuro" },
  { value: "system", label: "Sistema" },
];

export default function ThemeToggle() {
  const [theme, setTheme] = useState(null);

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme || "system");
  }, []);

  function changeTheme(value) {
    setTheme(value);
    if (value === "system") {
      delete document.documentElement.dataset.theme;
    } else {
      document.documentElement.dataset.theme = value;
    }
    try {
      localStorage.setItem("theme", value);
    } catch {}
  }

  return (
    <div className="theme-toggle" role="group" aria-label="Tema">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={theme === option.value}
          onClick={() => changeTheme(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
