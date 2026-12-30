import { Link, useLocation } from "react-router-dom";

export default function Confirmation() {
  const commande = useLocation().state;

  if (!commande) {
    return (
      <div>
        <h1>Confirmation</h1>
        <p>Aucune commande à afficher.</p>
        <Link to="/">Retour à l'accueil</Link>
      </div>
    );
  }

  return (
    <div>
      <h1>Paiement confirmé ✔</h1>
      <p>Merci ! Votre commande n° {commande.id} est enregistrée.</p>

      {commande.kind === "reservation" ? (
        <ul>
          <li>Réservation ponctuelle</li>
          <li>Véhicule : {commande.type}</li>
          <li>Date d'arrivée : {commande.date}</li>
          <li>
            Durée : {commande.duree} {commande.unite}
          </li>
        </ul>
      ) : (
        <ul>
          <li>Abonnement {commande.formule}</li>
          <li>Véhicule : {commande.type}</li>
          <li>
            Du {commande.dateDebut} au {commande.dateFin}
          </li>
        </ul>
      )}

      <p>Montant payé : {commande.prix.toFixed(2)} €</p>
      <p>
        <em>Un e-mail de confirmation vous sera envoyé.</em>
      </p>

      <Link to="/mon-espace">Voir mon espace</Link>
      {" | "}
      <Link to="/">Retour à l'accueil</Link>
    </div>
  );
}