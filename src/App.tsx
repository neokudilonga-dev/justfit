import { useState } from "react";
import { days, dayByNumber } from "./data/days";
import Home from "./components/Home";
import DayList from "./components/DayList";
import Workout from "./components/Workout";
import type { DayDef } from "./data/days";

type View = { kind: "home" } | { kind: "list" } | { kind: "workout"; day: DayDef };

export default function App() {
  const [view, setView] = useState<View>({ kind: "home" });
  const [completed, setCompleted] = useState<Set<number>>(new Set());

  const markDone = (d: number) => setCompleted((s) => new Set(s).add(d));

  return (
    <div className="app">
      {view.kind === "home" && (
        <Home
          completed={completed.size}
          onStart={() => setView({ kind: "list" })}
        />
      )}
      {view.kind === "list" && (
        <DayList
          completed={completed}
          onPick={(d) => setView({ kind: "workout", day: dayByNumber(d) })}
          onBack={() => setView({ kind: "home" })}
        />
      )}
      {view.kind === "workout" && (
        <Workout
          day={view.day}
          onDone={(d) => {
            markDone(d);
            setView({ kind: "list" });
          }}
          onBack={() => setView({ kind: "list" })}
        />
      )}
    </div>
  );
}
