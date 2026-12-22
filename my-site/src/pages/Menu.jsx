import { useOutletContext } from "react-router-dom";
import { useState } from "react";
import MenuCard from "../components/MenuCard";
export default function Menu({ favorites = false }) {
  const { items, fav } = useOutletContext();
  const [query, setQuery] = useState("");
  const shown = items.filter(
    (p) =>
      (!favorites || fav.includes(p.id)) &&
      p.title.toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <section className="catalog">
      <small className="eyebrow">
        УГЛИ / {favorites ? "КОЛЛЕКЦИЯ" : "КАТАЛОГ"}
      </small>
      <h2>
        {favorites ? "Избранное" : "Наше меню"}
        <em>.</em>
      </h2>
      <input
        className="search"
        type="search"
        aria-label="Поиск по названию"
        placeholder="Поиск по названию"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <div className="grid">
        {shown.map((p) => (
          <MenuCard key={p.id} {...p} />
        ))}
      </div>
      {!shown.length && (
        <p>
          {favorites && !fav.length
            ? "Сохраняйте понравившиеся позиции с помощью сердца."
            : "По вашему запросу ничего не найдено."}
        </p>
      )}
    </section>
  );
}
