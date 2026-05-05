import { useState, useEffect } from "react";
import { db } from "../firebase";
import {
  collection,
  addDoc,
  onSnapshot,
  doc,
  setDoc
} from "firebase/firestore";

import Login from "../components/user/Login";
import ChooseNumber from "../components/user/ChooseNumber";
import Waiting from "../components/user/Waiting";

export default function UserPage() {
  const [step, setStep] = useState("login");
  const [name, setName] = useState("");
  const [selected, setSelected] = useState([]);

  const [players, setPlayers] = useState([]);
  const [isLocked, setIsLocked] = useState(false);
  const [displayNumbers, setDisplayNumbers] = useState([]);
  const [winnerName, setWinnerName] = useState("");

  useEffect(() => {
    const unsubPlayers = onSnapshot(collection(db, "players"), (snap) => {
      setPlayers(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    });

    const unsubGame = onSnapshot(doc(db, "game", "current"), (snap) => {
      const data = snap.data();
      if (!data) return;

      if (data.state === "spinning") {
        setIsLocked(true);
        runAnimation(data.winningCode, data.winnerName);
      }

      if (data.state === "waiting") {
        setIsLocked(false);
        setDisplayNumbers([]);
        setWinnerName("");
        setSelected([]);
        setStep("login");
      }
    });

    return () => {
      unsubPlayers();
      unsubGame();
    };
  }, []);

  const runAnimation = (code, winner) => {
    setDisplayNumbers([]);
    setWinnerName("");

    let i = 0;
    const interval = setInterval(() => {
      setDisplayNumbers(prev => [...prev, code[i]]);
      playTickSound();
      i++;

      if (i >= code.length) {
        clearInterval(interval);
        setWinnerName(winner);
        playWinSound();
        triggerConfetti();
      }
    }, 550);
  };

  const submit = async () => {
    if (selected.length !== 6) return alert("Phải chọn đủ 6 số!");
    await addDoc(collection(db, "players"), { name, code: selected });
    setStep("waiting");
  };

  return (
    <>
      {step === "login" && <Login name={name} setName={setName} setStep={setStep} />}
      {step === "choose" && (
        <ChooseNumber
          selected={selected}
          setSelected={setSelected}
          submit={submit}
          isLocked={isLocked}
        />
      )}
      {step === "waiting" && (
        <Waiting
          players={players}
          displayNumbers={displayNumbers}
          winnerName={winnerName}
          isLocked={isLocked}
        />
      )}
    </>
  );
}

// Âm thanh
const playTickSound = () => {
  const audio = new Audio("https://freesound.org/data/previews/276/276951_5123854-lq.mp3");
  audio.volume = 0.4;
  audio.play();
};

const playWinSound = () => {
  const audio = new Audio("https://freesound.org/data/previews/387/387186_7258994-lq.mp3");
  audio.volume = 0.7;
  audio.play();
};

const triggerConfetti = () => {
  import("canvas-confetti").then((confetti) => {
    confetti.default({
      particleCount: 200,
      spread: 80,
      origin: { y: 0.6 }
    });
  });
};