import { Link, useOutletContext } from "react-router-dom";
import Icon from "./Icon";
import { money } from "../api/api";
export default function MenuCard({ id, image, title, description, price }) {
  const { fav, toggle, cart, add } = useOutletContext();
  return (
    <article data-aos="fade-up">
      <Link to={"/menu/" + id}>
        <img loading="lazy" src={image} alt={title} />
      </Link>
      <button
        className={"heart " + (fav.includes(id) ? "on" : "")}
        aria-label="Избранное"
        aria-pressed={fav.includes(id)}
        onClick={() => toggle(id)}
      >
        <Icon name="heart" />
      </button>
      <div className="body">
        <h3>
          <Link to={"/menu/" + id}>{title}</Link>
        </h3>
        <p>{description}</p>
        <footer>
          <b>{money(price)}</b>
          <button aria-label={"Добавить " + title} onClick={() => add(id)}>
            + {cart[id] || ""}
          </button>
        </footer>
      </div>
    </article>
  );
}
