import { useEffect, useState } from "react";
import { getCommandes } from "../services/api";

export default function MonEspace() {
  const [commandes, setCommandes] = useState(null);

  useEffect(() => {
    getCommandes().then(setCommandes);
  }, []);

  if (!commandes) return <p>Chargement...</p>;

  const today = new Date().toISOString().split("T")[0];
  const recentes = [...commandes].reverse();
  const reservations = recentes.filter((c) => c.kind === "reservation");
  const abonnements = recentes.filter((c) => c.kind === "abonnement");

  return (
    <div>
      <h1>Mon espace</h1>

      <h2>Mes abonnements</h2>
      {abonnements.length === 0 ? (
        <p>Aucun abonnement.</p>
      ) : (
        <table border="1" cellPadding="8">
          <thead>
            <tr>
              <th>N°</th>
              <th>Formule</th>
              <th>Véhicule</th>
              <th>Début</th>
              <th>Fin</th>
              <th>Prix</th>
              <th>Statut</th>
            </tr>
          </thead>
          <tbody>
            {abonnements.map((a) => (
              <tr key={a.id}>
                <td>{a.id}</td>
                <td>{a.formule}</td>
                <td>{a.type}</td>
                <td>{a.dateDebut}</td>
                <td>{a.dateFin}</td>
                <td>{a.prix.toFixed(2)} €</td>
                <td>{a.dateFin < today ? "Expiré" : "Actif"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <h2>Mes réservations</h2>
      {reservations.length === 0 ? (
        <p>Aucune réservation.</p>
      ) : (
        <table border="1" cellPadding="8">
          <thead>
            <tr>
              <th>N°</th>
              <th>Véhicule</th>
              <th>Date</th>
              <th>Durée</th>
              <th>Prix</th>
              <th>Statut</th>
            </tr>
          </thead>
          <tbody>
            {reservations.map((r) => (
              <tr key={r.id}>
                <td>{r.id}</td>
                <td>{r.type}</td>
                <td>{r.date}</td>
                <td>
                  {r.duree} {r.unite}
                </td>
                <td>{r.prix.toFixed(2)} €</td>
                <td>{r.statut}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}