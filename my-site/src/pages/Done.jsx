import { Navigate, Link, useOutletContext } from "react-router-dom";
export default function Done() {
  const { receipt } = useOutletContext();
  return receipt ? (
    <>
      <h2>Заказ принят</h2>
      <p>№ {receipt}</p>
      <Link to="/">Вернуться в меню →</Link>
    </>
  ) : (
    <Navigate to="/" />
  );
}
