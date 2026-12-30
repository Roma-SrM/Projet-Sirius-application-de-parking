import parking from "../data/parking.json";
import tarifs from "../data/tarifs.json";

// then change to fetch("http://.../api/...")
export async function getParking() {
  return parking;
}

export async function getTarifs() {
  return tarifs;
}