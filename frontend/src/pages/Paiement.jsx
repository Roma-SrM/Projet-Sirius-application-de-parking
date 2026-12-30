import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { saveCommande } from "../services/api";

export default function Paiement() {
  const location = useLocation();
  const navigate = useNavigate();
  const commande = location.state;

  const [nom, setNom] = useState("");
  const [numero, setNumero] = useState("");
  const [expiration, setExpiration] = useState("");
  const [cvc, setCvc] = useState("");
  const [enCours, setEnCours] = useState(false);

  // Si on ouvre /paiement directement, sans commande
  if (!commande) {
    return (
      <div>
        <h1>Paiement</h1>
        <p>Aucune commande en cours.</p>
        <Link to="/reservation">Réserver une place</Link>
        {" | "}
        <Link to="/abonnement">Souscrire un abonnement</Link>
      </div>
    );
  }

  const formValide =
    nom.trim() !== "" &&
    numero.replace(/\s/g, "").length === 16 &&
    /^\d{2}\/\d{2}$/.test(expiration) &&
    cvc.length === 3;

  function handleSubmit(e) {
    e.preventDefault();
    setEnCours(true);
    // SIMULATION : plus tard, appel à l'API + Stripe
    setTimeout(async () => {
  const saved = await saveCommande(commande);
  navigate("/confirmation", { state: saved });
}, 1000);
  }

  return (
    <div>
      <h1>Paiement</h1>

      <h2>Récapitulatif</h2>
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
      <h3>Total : {commande.prix.toFixed(2)} €</h3>

      <h2>Carte bancaire</h2>
      <p>
        <em>Mode test : aucun paiement réel. Carte de test : 4242 4242 4242 4242</em>
      </p>

      <form onSubmit={handleSubmit}>
        <p>
          <label>
            Titulaire de la carte :{" "}
            <input
              type="text"
              value={nom}
              onChange={(e) => setNom(e.target.value)}
            />
          </label>
        </p>
        <p>
          <label>
            Numéro de carte :{" "}
            <input
              type="text"
              inputMode="numeric"
              maxLength={19}
              placeholder="4242 4242 4242 4242"
              value={numero}
              onChange={(e) =>
                setNumero(
                  e.target.value
                    .replace(/\D/g, "")
                    .slice(0, 16)
                    .replace(/(.{4})/g, "$1 ")
                    .trim()
                )
              }
            />
          </label>
        </p>
        <p>
          <label>
            Expiration :{" "}
            <input
              type="text"
              maxLength={5}
              placeholder="MM/AA"
              value={expiration}
              onChange={(e) => setExpiration(e.target.value)}
            />
          </label>{" "}
          <label>
            CVC :{" "}
            <input
              type="text"
              inputMode="numeric"
              maxLength={3}
              value={cvc}
              onChange={(e) => setCvc(e.target.value.replace(/\D/g, ""))}
            />
          </label>
        </p>

        <button type="submit" disabled={!formValide || enCours}>
          {enCours
            ? "Paiement en cours..."
            : `Payer ${commande.prix.toFixed(2)} €`}
        </button>
      </form>
    </div>
  );
}