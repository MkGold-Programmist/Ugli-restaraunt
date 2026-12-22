import { useOutletContext, useParams, Link } from "react-router-dom";
import MenuAboutCard from "../components/MenuAboutCard";
export default function MenuProduct() {
  const { id } = useParams(),
    { items } = useOutletContext();
  const product = items.find((p) => p.id === id);
  return product ? (
    <MenuAboutCard {...product} />
  ) : (
    <p>
      Позиция отсутствует. <Link to="/menu">Вернуться в меню</Link>
    </p>
  );
}
