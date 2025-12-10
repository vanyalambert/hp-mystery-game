export default function StoryBox({ text }) {
  return (
    <div className="parchment" style={{ marginTop: 20 }}>
      <h2>📜 Story Scene</h2>
      <p>{text}</p>
    </div>
  );
}
