import { useState } from "react";
import Header from "./components/Header";
import SuspectCard from "./components/SuspectCard";
import MagicButton from "./components/MagicButton";
import StoryBox from "./components/StoryBox";
import ClueList from "./components/ClueList";
import "./theme.css";
import "./suspects.css";


function App() {
  const [blueprint, setBlueprint] = useState(null);
  const [scene, setScene] = useState("");
  const [clues, setClues] = useState([]);

  // Start a new game
  async function startGame() {
    try {
      const res = await fetch("http://127.0.0.1:8000/new_game?player_id=player1");
      const data = await res.json();
      console.log("Blueprint from backend:", data);

      setBlueprint(data.blueprint);
      setClues([]); // reset clues
      setScene(""); // reset story text
    } catch (err) {
      console.error("FETCH ERROR:", err);
    }
  }

  // Handle interviewing or searching
  async function doAction(action) {
    const res = await fetch("http://127.0.0.1:8000/action", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ player_id: "player1", action }),
    });

    const data = await res.json();
    setScene(data.scene);

    if (data.clue) {
      setClues((prev) => [...prev, data.clue]);
    }
  }

  // Reveal next clue manually
  async function getClue() {
    try {
      const res = await fetch("http://127.0.0.1:8000/clue", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ player_id: "player1" })
      });

      const data = await res.json();

      if (data.clue) {
        setClues((prev) => [...prev, data.clue]);
      }
    } catch (err) {
      console.error("FETCH ERROR (clue):", err);
    }
  }

  // Accuse a suspect
  async function accuse(suspectName) {
    const res = await fetch("http://127.0.0.1:8000/accuse", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ player_id: "player1", suspect: suspectName }),
    });

    const data = await res.json();
    setScene(data.message); // Show win/lose result
  }

  return (
    <div className="hp-container">
      <Header />

      {!blueprint && (
        <MagicButton onClick={startGame}>Start New Case</MagicButton>
      )}

      {blueprint && (
        <>
          <h2>Suspects</h2>

          <div className="suspect-grid">
            {blueprint.suspects.map((s, i) => (
              <SuspectCard
                key={i}
                suspect={s}
                onSelect={(name) => doAction(`interview ${name}`)}
                onAccuse={(name) => accuse(name)}
              />
            ))}
          </div>

          <ClueList clues={clues} />
          <StoryBox text={scene} />

          <MagicButton onClick={() => doAction("search area")}>
            Search Location 🔍
          </MagicButton>

          <MagicButton onClick={getClue}>
            Reveal Clue 🕵️‍♂️
          </MagicButton>
        </>
      )}
    </div>
  );
}

export default App;
