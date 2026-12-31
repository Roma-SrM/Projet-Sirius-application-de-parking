import { useEffect, useState } from "react";
import { getParking } from "../services/api";
import PlanParking from "../components/PlanParking";

export default function Accueil() {
  const [parking, setParking] = useState(null);

  useEffect(() => {
    getParking().then(setParking);
  }, []);

  if (!parking) return <p>Chargement...</p>;

  return (
    <div>
      <h1>{parking.nom}</h1>
      <p>{parking.adresse}</p>
      <p>{parking.horaires}</p>

      <h2>Places disponibles</h2>
      <ul>
        {parking.places.map((p) => (
          <li key={p.type}>
            {p.type} : {p.disponibles} / {p.total}
          </li>
        ))}
      </ul>
      <h2>Plan du parking</h2>
<PlanParking places={parking.places} />

      <h2>Services</h2>
      <ul>
        {parking.services.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
    </div>
  );
}