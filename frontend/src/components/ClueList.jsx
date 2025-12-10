import './clue.css';

export default function ClueList({ clues }) {
  if (!clues || clues.length === 0) return null;  

  return (
    <div className="clue-scroll">
      <h2>🔎 Discovered Clues</h2>
      <ul>
        {clues.map((c, i) => {
         
          if (typeof c === "string") {
            return <li key={i}>{c}</li>;
          }

          
          return (
            <li key={i}>
              <strong>{c.type ?? "Clue"}:</strong> {c.description ?? ""}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
