import { Moon, Sun } from "lucide-react";

function ThemeToggle({ darkMode, setDarkMode }) {
  return (
    <button
      className="theme-toggle"
      onClick={() => setDarkMode(!darkMode)}
      title="Change Theme"
    >
      {darkMode ? <Sun size={22} /> : <Moon size={22} />}
    </button>
  );
}

export default ThemeToggle;