import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav>
      <Link to="/">Accueil</Link>{" | "}
      <Link to="/tarifs">Tarifs</Link>{" | "}
      <Link to="/reservation">Réserver</Link>{" | "}
      <Link to="/abonnement">Abonnement</Link>{" | "}
      <Link to="/mon-espace">Mon espace</Link>
    </nav>
  );
}