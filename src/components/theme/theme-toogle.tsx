"use client";
import { useTheme } from "@/lib/theme/theme-provider";
const labels: Record<string, string> = {
  light: "Claro",
  dark: "Escuro",
  system: "Sistema",
};
export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  function cycle(): void {
    const next = theme === "light" ? "dark" : theme === "dark" ? "system" : "light";
    setTheme(next);
  }
  return (
    <button
      type="button"
      onClick={cycle}
      aria-label={`Tema atual: ${labels[theme]}. Clique para alternar.`}
      aria-live="polite"
      className="rounded p-2 hover:bg-sobre-cabecalho/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sobre-cabecalho"
    >
      {theme === "light" ? "☀" : theme === "dark" ? "☽" : "⚙"}
    </button>
  );
}
