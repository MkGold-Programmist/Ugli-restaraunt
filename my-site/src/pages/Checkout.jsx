import { Navigate, useOutletContext } from "react-router-dom";
import { money } from "../api/api";
import axios from "axios";
export default function Checkout() {
  const { items, cart, count, total, receipt, setCart, setReceipt } =
    useOutletContext();
  return count ? (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        const button = e.currentTarget.querySelector("button");
        button.disabled = true;
        try {
          const { data } = await axios.post("/api/orders", {
            cart: Object.fromEntries(
              Object.entries(cart).filter(([id]) =>
                items.some((p) => p.id === id),
              ),
            ),
            table: Number(e.target.table.value),
          });
          setReceipt(data.id.slice(0, 8));
          setCart({});
        } catch {
          alert("Не удалось отправить заказ. Попробуйте снова.");
          button.disabled = false;
        }
      }}
    >
      <h2>Оформление заказа</h2>
      <label>
        Номер столика <input required name="table" type="number" min="1" />
      </label>
      <p>Итого {money(total)}</p>
      <button>Подтвердить заказ</button>
    </form>
  ) : (
    <Navigate to={receipt ? "/done" : "/cart"} replace />
  );
}

