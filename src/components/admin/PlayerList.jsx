export default function PlayerList({ players }) {
  return (
    <div className="card">
      <h3>Danh sách người chơi</h3>

      {players.map((p) => (
        <div key={p.id}>
          👤 {p.name} → {p.code.join("-")}
        </div>
      ))}
    </div>
  );
}