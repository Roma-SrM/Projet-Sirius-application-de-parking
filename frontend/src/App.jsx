import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Accueil from "./pages/Accueil";
import Tarifs from "./pages/Tarifs";
import Reservation from "./pages/Reservation";
import Abonnement from "./pages/Abonnement";
import Paiement from "./pages/Paiement";
import Confirmation from "./pages/Confirmation";
import MonEspace from "./pages/MonEspace";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route path="/tarifs" element={<Tarifs />} />
          <Route path="/reservation" element={<Reservation />} />
          <Route path="/abonnement" element={<Abonnement />} />
          <Route path="/paiement" element={<Paiement />} />
          <Route path="/confirmation" element={<Confirmation />} />
          <Route path="/mon-espace" element={<MonEspace />} />
        </Routes>
      </main>
    </>
  );
}