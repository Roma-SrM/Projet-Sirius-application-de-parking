import { useEffect, useState } from "react";
import { getTarifs } from "../services/api";

export default function Tarifs() {
  const [tarifs, setTarifs] = useState(null);

  useEffect(() => {
    getTarifs().then(setTarifs);
  }, []);

  if (!tarifs) return <p>Chargement...</p>;

  return (
    <div>
      <h1>Tarifs</h1>

      <h2>Stationnement ponctuel</h2>
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Type de véhicule</th>
            <th>Prix / heure</th>
            <th>Prix / jour</th>
          </tr>
        </thead>
        <tbody>
          {tarifs.ponctuel.map((t) => (
            <tr key={t.type}>
              <td>{t.type}</td>
              <td>{t.prix_heure} €</td>
              <td>{t.prix_jour} €</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Abonnements</h2>
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Formule</th>
            <th>Durée</th>
            <th>Voiture</th>
            <th>Moto</th>
            <th>Camion</th>
          </tr>
        </thead>
        <tbody>
          {tarifs.abonnements.map((a) => (
            <tr key={a.id}>
              <td>{a.nom}</td>
              <td>{a.duree_jours} jours</td>
              <td>{a.prix.voiture} €</td>
              <td>{a.prix.moto} €</td>
              <td>{a.prix.camion} €</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}