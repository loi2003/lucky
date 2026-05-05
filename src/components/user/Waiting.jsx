export default function Waiting({ players, displayNumbers, winnerName, isLocked }) {
  return (
    <div className="center min-h-screen bg-black text-white overflow-hidden relative">
      <div className="text-center">
        <h2 className="text-5xl mb-4">🎰 ĐANG QUAY THƯỞNG...</h2>
        <p className="text-3xl mb-12">{players.length} người tham gia</p>

        {isLocked && (
          <>
            <div className="numbers flex justify-center gap-6 my-12">
              {displayNumbers.map((n, i) => (
                <div key={i} className="ball text-8xl font-bold w-24 h-24 flex items-center justify-center bg-yellow-400 text-black rounded-full shadow-2xl">
                  {n}
                </div>
              ))}
            </div>

            {winnerName && (
              <h1 className="winner text-7xl font-bold text-yellow-400 animate-bounce mt-8">
                🏆 {winnerName}
              </h1>
            )}
          </>
        )}
      </div>
    </div>
  );
}