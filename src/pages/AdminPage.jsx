import { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, onSnapshot, doc, setDoc, getDocs, deleteDoc } from "firebase/firestore";

export default function AdminPage() {
  const [players, setPlayers] = useState([]);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "players"), (snap) => {
      setPlayers(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    });
    return () => unsub();
  }, []);

  const randomWinner = async () => {
    if (players.length === 0) return alert("Chưa có người chơi!");

    const win = players[Math.floor(Math.random() * players.length)];

    await setDoc(doc(db, "game", "current"), {
      state: "spinning",
      winningCode: win.code,
      winnerName: win.name,
      timestamp: Date.now()
    });

    setTimeout(resetGame, 6500);
  };

  const resetGame = async () => {
    const snap = await getDocs(collection(db, "players"));
    await Promise.all(snap.docs.map(d => deleteDoc(d.ref)));

    await setDoc(doc(db, "game", "current"), {
      state: "waiting",
      winningCode: [],
      winnerName: ""
    });
  };

  return (
    <div className="admin p-6">
      <h1 className="text-4xl font-bold mb-4">🎯 ADMIN DASHBOARD</h1>
      <h3 className="text-2xl mb-6">{players.length} người chơi</h3>

      <button
        onClick={randomWinner}
        className="bg-red-600 hover:bg-red-700 text-white text-2xl px-10 py-4 rounded-xl font-bold"
      >
        🎰 QUAY THƯỞNG NGAY
      </button>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {players.map(p => (
          <div key={p.id} className="bg-gray-800 text-white p-4 rounded-lg">
            👤 <strong>{p.name}</strong> → {p.code.join(" - ")}
          </div>
        ))}
      </div>
    </div>
  );
}