import { Link, useOutletContext } from "react-router-dom";
import { money } from "../api/api";
export default function Cart() {
  const { items, cart, add, total, count } = useOutletContext();
  return (
    <>
      <h2>Ваш заказ</h2>
      {items.map(
        (d) =>
          cart[d.id] > 0 && (
            <div className="row" key={d.id}>
              <strong>{d.title}</strong>
              <button onClick={() => add(d.id, -1)}>−</button>
              {cart[d.id]}
              <button onClick={() => add(d.id)}>+</button>
              {money(cart[d.id] * d.price)}
            </div>
          ),
      )}
      {count ? (
        <>
          <p>Итого {money(total)}</p>
          <Link className="btn" to="/checkout">
            Оформить заказ
          </Link>
        </>
      ) : (
        <Link to="/">Корзина пуста · Перейти в меню →</Link>
      )}
    </>
  );
}

