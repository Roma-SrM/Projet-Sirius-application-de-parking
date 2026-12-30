import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getParking, getTarifs } from "../services/api";

export default function Abonnement() {
  const navigate = useNavigate();
  const [parking, setParking] = useState(null);
  const [tarifs, setTarifs] = useState(null);

  const [formuleId, setFormuleId] = useState(1);
  const [type, setType] = useState("voiture");
  const [dateDebut, setDateDebut] = useState("");

  useEffect(() => {
    getParking().then(setParking);
    getTarifs().then(setTarifs);
  }, []);

  if (!parking || !tarifs) return <p>Chargement...</p>;

  const formule = tarifs.abonnements.find((a) => a.id === formuleId);
  const place = parking.places.find((p) => p.type === type);
  const prix = formule.prix[type];
  const today = new Date().toISOString().split("T")[0];

  let dateFin = "";
  if (dateDebut) {
    const d = new Date(dateDebut);
    d.setDate(d.getDate() + formule.duree_jours);
    dateFin = d.toISOString().split("T")[0];
  }

  const formValide = dateDebut !== "" && place.disponibles > 0;

  function handleSubmit(e) {
    e.preventDefault();
    navigate("/paiement", {
      state: {
        kind: "abonnement",
        formule: formule.nom,
        type,
        dateDebut,
        dateFin,
        prix,
      },
    });
  }

  return (
    <div>
      <h1>Souscrire un abonnement</h1>

      <form onSubmit={handleSubmit}>
        <p>
          <label>
            Formule :{" "}
            <select
              value={formuleId}
              onChange={(e) => setFormuleId(Number(e.target.value))}
            >
              {tarifs.abonnements.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.nom} ({a.duree_jours} jours)
                </option>
              ))}
            </select>
          </label>
        </p>

        <p>
          <label>
            Type de véhicule :{" "}
            <select value={type} onChange={(e) => setType(e.target.value)}>
              {parking.places.map((p) => (
                <option key={p.type} value={p.type}>
                  {p.type}
                </option>
              ))}
            </select>
          </label>
        </p>

        <p>
          Places disponibles : {place.disponibles} / {place.total}
        </p>
        {place.disponibles === 0 && (
          <p>Aucune place disponible pour ce type de véhicule.</p>
        )}

        <p>
          <label>
            Date de début :{" "}
            <input
              type="date"
              min={today}
              value={dateDebut}
              onChange={(e) => setDateDebut(e.target.value)}
            />
          </label>
        </p>

        {dateFin && <p>Date de fin : {dateFin}</p>}

        <h2>Prix : {prix.toFixed(2)} €</h2>

        <button type="submit" disabled={!formValide}>
          Continuer vers le paiement
        </button>
      </form>
    </div>
  );
}