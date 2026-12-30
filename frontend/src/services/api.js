import parking from "../data/parking.json";
import tarifs from "../data/tarifs.json";

const STORAGE_KEY = "sirius_commandes";

// leter chenge to fetch("http://.../api/...")
export async function getParking() {
  return parking;
}

export async function getTarifs() {
  return tarifs;
}

// SIMULATION : stockage local, à remplacer par l'API 
export async function getCommandes() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

export async function saveCommande(commande) {
  const commandes = await getCommandes();
  const nouvelle = {
    ...commande,
    id: Date.now(),
    statut: "payé",
    creeLe: new Date().toISOString(),
  };
  commandes.push(nouvelle);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(commandes));
  return nouvelle;
}