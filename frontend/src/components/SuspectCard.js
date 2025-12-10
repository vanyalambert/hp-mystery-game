import { useState } from "react";
import "./SuspectCard.css";

function SuspectCard({ suspect, onSelect, onAccuse }) {
  const [flash, setFlash] = useState(false);

  function handleAccuse() {
    setFlash(true);
    setTimeout(() => setFlash(false), 300); // flash lasts 300ms
    onAccuse(suspect.name);
  }

  return (
    <div className={`suspect-card ${flash ? "flash-dark" : ""}`}>
      <h3>{suspect.name}</h3>
      <p>{suspect.motive}</p>

      <div className="suspect-buttons">
        <button onClick={() => onSelect(suspect.name)}>
          Interview
        </button>

        <button className="accuse-btn" onClick={handleAccuse}>
          Accuse ❗
        </button>
      </div>
    </div>
  );
}

export default SuspectCard;
