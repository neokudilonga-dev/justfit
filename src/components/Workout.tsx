import { useEffect, useRef, useState } from "react";
import { move } from "../data/moves";
import { punk } from "../audio/engine";
import type { DayDef } from "../data/days";

type Phase = { moveId: string; seconds: number; kind: "work" | "rest" };

function buildPhases(day: DayDef): Phase[] {
  const phases: Phase[] = [];
  for (const m of day.warmUp) {
    phases.push({ moveId: m.move, seconds: m.work, kind: "work" });
    if (m.rest) phases.push({ moveId: m.move, seconds: m.rest, kind: "rest" });
  }
  for (const c of day.circuit) {
    for (let r = 0; r < c.rounds; r++) {
      phases.push({ moveId: c.move, seconds: c.work, kind: "work" });
      if (c.rest) phases.push({ moveId: c.move, seconds: c.rest, kind: "rest" });
    }
  }
  for (const m of day.coolDown) {
    phases.push({ moveId: m.move, seconds: m.work, kind: "work" });
    if (m.rest) phases.push({ moveId: m.move, seconds: m.rest, kind: "rest" });
  }
  return phases;
}

export default function Workout({
  day,
  onDone,
  onBack,
}: {
  day: DayDef;
  onDone: (d: number) => void;
  onBack: () => void;
}) {
  const phases = useRef(buildPhases(day)).current;
  const [idx, setIdx] = useState(0);
  const [remaining, setRemaining] = useState(phases[0]?.seconds ?? 0);
  const [score, setScore] = useState(0);
  const [running, setRunning] = useState(true);
  const [finished, setFinished] = useState(false);
  const [sound, setSound] = useState(false);

  useEffect(() => {
    return () => punk.stop();
  }, []);

  const toggleSound = () => {
    const next = !sound;
    setSound(next);
    if (next) punk.start(day.bpm);
    else punk.stop();
  };

  useEffect(() => {
    if (!running || finished) return;
    const t = setInterval(() => {
      setRemaining((r) => {
        if (r <= 1) {
          // advance
          setIdx((i) => {
            const next = i + 1;
            if (next >= phases.length) {
              setFinished(true);
              return i;
            }
            setRemaining(phases[next].seconds);
            return next;
          });
          return 0;
        }
        return r - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [running, finished, phases]);

  const phase = phases[idx];
  const m = phase ? move(phase.moveId as any) : null;

  const hit = () => {
    if (phase?.kind === "work") setScore((s) => s + 10);
  };

  if (finished) {
    return (
      <div className="screen workout">
        <div className="finish">
          <h2>DAY {day.day} COMPLETE</h2>
          <p>{day.title}</p>
          <p className="score">Score: {score}</p>
          <button className="cta" onClick={() => onDone(day.day)}>CONTINUE</button>
        </div>
      </div>
    );
  }

  return (
    <div className="screen workout">
      <header className="topbar">
        <button onClick={onBack}>✕</button>
        <span>{day.title}</span>
        <span style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <span>Score {score}</span>
          <button onClick={toggleSound}>{sound ? "🔊" : "🔇"}</button>
        </span>
      </header>
      <div className="stage">
        <div className="media">
          <img src={`${import.meta.env.BASE_URL}media/${phase?.moveId}.gif`} alt={m?.name} onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
        </div>
        <div className="arrowlane">
          <div className="arrow">▲</div>
          <div className="arrow">◀</div>
          <div className="arrow">▼</div>
          <div className="arrow">▶</div>
        </div>
        <div className="timer">{remaining}</div>
        <div className="kind">{phase?.kind === "work" ? "WORK" : "REST"}</div>
        <h3>{m?.name}</h3>
        <ul className="cues">
          {m?.cue.map((c, i) => <li key={i}>{c}</li>)}
        </ul>
        <p className="focus">{m?.focus}</p>
      </div>
      <div className="controls">
        <button className="hit" onClick={hit}>HIT</button>
        <button onClick={() => setRunning((r) => !r)}>{running ? "PAUSE" : "RESUME"}</button>
      </div>
    </div>
  );
}
