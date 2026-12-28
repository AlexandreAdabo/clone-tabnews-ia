"use client";

import { useSyncExternalStore } from "react";

const options = [
  { value: "light", label: "Claro" },
  { value: "dark", label: "Escuro" },
  { value: "system", label: "Sistema" },
];

function subscribe(callback) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

function getSnapshot() {
  return document.documentElement.dataset.theme || "system";
}

function getServerSnapshot() {
  return null;
}

function changeTheme(value) {
  if (value === "system") {
    delete document.documentElement.dataset.theme;
  } else {
    document.documentElement.dataset.theme = value;
  }
  try {
    localStorage.setItem("theme", value);
  } catch {
    // Sem acesso ao localStorage (ex.: modo privado): o tema só não fica salvo.
  }
}

export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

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
