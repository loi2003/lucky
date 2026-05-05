export default function ChooseNumber({ selected, setSelected, submit, isLocked }) {
  const choose = (n) => {
    if (isLocked || selected.includes(n)) return;
    if (selected.length < 6) setSelected([...selected, n]);
  };

  const randomPick = () => {
    let arr = [];
    while (arr.length < 6) {
      const n = Math.floor(Math.random() * 10);
      if (!arr.includes(n)) arr.push(n);
    }
    setSelected(arr);
  };

  return (
    <div className="center min-h-screen bg-gradient-to-b from-purple-900 to-black text-white">
      <div className="card">
        <h2 className="text-4xl mb-6">🎯 Chọn 6 số may mắn</h2>

        <button onClick={randomPick} className="mb-6 bg-orange-500 hover:bg-orange-600 px-8 py-3 rounded-full text-xl">
          🎲 Random 6 số
        </button>

        <div className="grid grid-cols-5 gap-4 mb-8">
          {[...Array(10).keys()].map(n => (
            <button
              key={n}
              onClick={() => choose(n)}
              className={`w-16 h-16 text-4xl rounded-2xl transition-all ${
                selected.includes(n) ? "bg-yellow-400 text-black scale-110" : "bg-white/10 hover:bg-white/20"
              }`}
            >
              {n}
            </button>
          ))}
        </div>

        <p className="text-3xl mb-6 font-mono"> {selected.join("  -  ")} </p>

        <button
          onClick={submit}
          disabled={selected.length !== 6}
          className="w-full py-5 text-2xl font-bold rounded-2xl bg-green-600 hover:bg-green-700 disabled:bg-gray-600"
        >
          XÁC NHẬN & THAM GIA
        </button>
      </div>
    </div>
  );
}