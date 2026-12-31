// Visual map of the parking: one square per spot.
// Green = free, grey = taken.
export default function PlanParking({ places }) {
  return (
    <div>
      {places.map((p) => {
        const occupees = p.total - p.disponibles;

        return (
          <div key={p.type} className="plan-groupe">
            <h3>
              {p.type} ({p.disponibles} libres / {p.total})
            </h3>

            <div className="plan-grille">
              {Array.from({ length: p.total }, (_, i) => (
                <span
                  key={i}
                  className={i < occupees ? "place occupee" : "place libre"}
                  title={i < occupees ? "Occupée" : "Libre"}
                />
              ))}
            </div>
          </div>
        );
      })}

      <p className="plan-legende">
        <span className="place libre" /> Libre{" "}
        <span className="place occupee" /> Occupée
      </p>
    </div>
  );
}