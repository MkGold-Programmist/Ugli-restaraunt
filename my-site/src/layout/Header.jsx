import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Icon from "../components/Icon";
export default function Header({ count }) {
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme,
  );
  useEffect(() => {
    const system = matchMedia("(prefers-color-scheme: dark)");
    const sync = () => {
      const next =
        localStorage.getItem("ugli-theme") ||
        (system.matches ? "dark" : "light");
      document.documentElement.dataset.theme = next;
      setTheme(next);
    };
    system.addEventListener("change", sync);
    return () => system.removeEventListener("change", sync);
  }, []);
  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("ugli-theme", next);
    setTheme(next);
  }
  return (
    <header>
      <nav>
        <Link className="logo" to="/">
          <Icon name="fire" />
          УГЛИ<em>.</em>
        </Link>
        <Link className="navmenu" to="/menu">
          Меню
        </Link>
        <Link className="fav" to="/favorites">
          <Icon name="heart" /> Избранное
        </Link>
        <button
          className="theme"
          onClick={toggleTheme}
          aria-label="Тёмная тема"
          aria-pressed={theme === "dark"}
          title="Сменить тему"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            {theme === "dark" ? (
              <>
                <circle cx="12" cy="12" r="4" />
                <path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2" />
              </>
            ) : (
              <path d="M20.5 14A9 9 0 0 1 10 3a9 9 0 1 0 10.5 11Z" />
            )}
          </svg>
        </button>
        <Link className="basket" to="/cart">
          <Icon name="bag" /> Заказ <b>{count}</b>
        </Link>
      </nav>
    </header>
  );
}
