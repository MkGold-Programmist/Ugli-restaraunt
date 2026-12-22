import { Link } from "react-router-dom";
export default function Footer() {
  return (
    <footer className="sitefooter">
      <strong>УГЛИ.</strong>
      <Link to="/menu">Меню ресторана ↗</Link>
    </footer>
  );
}
