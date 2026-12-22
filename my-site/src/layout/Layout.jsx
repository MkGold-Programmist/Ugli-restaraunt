import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import Header from "./Header";
import Footer from "./Footer";
import getData from "../api/api";
function saved(k, d) {
  try {
    return JSON.parse(localStorage.getItem(k)) ?? d;
  } catch {
    return d;
  }
}

export default function Layout() {
  const [items, setItems] = useState(null),
    [error, setError] = useState(false);
  const [cart, setCart] = useState(() => saved("products-cart", {})),
    [fav, setFav] = useState(() => saved("products-favorites", [])),
    [receipt, setReceipt] = useState(null);
  function load() {

    getData()
      .then(setItems)
      .catch(() => setError(true));
  }
  useEffect(() => {
    load();
    AOS.init({ once: true, duration: 450 });
  }, []);
  useEffect(() => {
    localStorage.setItem("products-cart", JSON.stringify(cart));
    localStorage.setItem("products-favorites", JSON.stringify(fav));
  }, [cart, fav]);
  const add = (id, n = 1) =>
    setCart((prev) => ({ ...prev, [id]: Math.max(0, (prev[id] || 0) + n) }));
  const toggle = (id) =>
    setFav((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  const count = (items || []).reduce((s, p) => s + (cart[p.id] || 0), 0),
    total = (items || []).reduce((s, p) => s + p.price * (cart[p.id] || 0), 0);
  return (
    <>
      <Header count={count} />
      <main>
        {error ? (
          <p>
            Меню временно недоступно. <button onClick={() => { setError(false); load(); }}>Повторить</button>
          </p>
        ) : items ? (
          <Outlet
            context={{
              items,
              cart,
              fav,
              add,
              toggle,
              count,
              total,
              receipt,
              setReceipt,
              setCart,
            }}
          />
        ) : (
          <p>Загружаем меню…</p>
        )}
      </main>
      <Footer />
    </>
  );
}

