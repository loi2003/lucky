export default function Login({ name, setName, setStep }) {
  return (
    <div className="center">
      <h1>🎰 Spin Game</h1>

      <input
        placeholder="Nhập tên..."
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={() => setStep("choose")}>
        Bắt đầu
      </button>
    </div>
  );
}