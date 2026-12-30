import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getParking, getTarifs } from "../services/api";

export default function Reservation() {
  const navigate = useNavigate();
  const [parking, setParking] = useState(null);
  const [tarifs, setTarifs] = useState(null);

  const [type, setType] = useState("voiture");
  const [date, setDate] = useState("");
  const [unite, setUnite] = useState("heures");
  const [duree, setDuree] = useState(1);

  useEffect(() => {
    getParking().then(setParking);
    getTarifs().then(setTarifs);
  }, []);

  if (!parking || !tarifs) return <p>Chargement...</p>;

  const tarif = tarifs.ponctuel.find((t) => t.type === type);
  const place = parking.places.find((p) => p.type === type);
  const prix =
    unite === "heures" ? tarif.prix_heure * duree : tarif.prix_jour * duree;
  const today = new Date().toISOString().split("T")[0];
  const formValide = date !== "" && duree >= 1 && place.disponibles > 0;

  function handleSubmit(e) {
    e.preventDefault();
    navigate("/paiement", {
      state: { kind: "reservation", type, date, unite, duree, prix },
    });
  }

  return (
    <div>
      <h1>Réserver une place</h1>

      <form onSubmit={handleSubmit}>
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
            Date d'arrivée :{" "}
            <input
              type="date"
              min={today}
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </label>
        </p>

        <p>
          <label>
            Durée :{" "}
            <input
              type="number"
              min="1"
              value={duree}
              onChange={(e) => setDuree(Number(e.target.value))}
            />
          </label>{" "}
          <select value={unite} onChange={(e) => setUnite(e.target.value)}>
            <option value="heures">heure(s)</option>
            <option value="jours">jour(s)</option>
          </select>
        </p>

        <h2>Prix : {prix.toFixed(2)} €</h2>

        <button type="submit" disabled={!formValide}>
          Continuer vers le paiement
        </button>
      </form>
    </div>
  );
}