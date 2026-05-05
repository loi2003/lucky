export default function ControlPanel({ count, onSpin }) {
  return (
    <div className="card">
      <h3>{count} người chơi</h3>
      <button onClick={onSpin}>
        🎰 Random Winner
      </button>
    </div>
  );
}