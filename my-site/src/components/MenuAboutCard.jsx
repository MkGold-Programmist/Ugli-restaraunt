import { Link, useOutletContext } from "react-router-dom";
import { money } from "../api/api";
export default function MenuAboutCard({
  id,
  title,
  image,
  price,
  description,
}) {
  const { add, cart, toggle, fav } = useOutletContext();
  return (
    <section className="detail">
      <img src={image} alt={title} />
      <div>
        <Link to="/menu">← К меню</Link>
        <h1>{title}</h1>
        <p>{description}</p>
        <button onClick={() => add(id)}>
          Добавить · {money(price)} {cart[id] ? "(" + cart[id] + ")" : ""}
        </button>{" "}
        <button onClick={() => toggle(id)} aria-pressed={fav.includes(id)}>
          {fav.includes(id) ? "♥ В избранном" : "♡ В избранное"}
        </button>
      </div>
    </section>
  );
}
