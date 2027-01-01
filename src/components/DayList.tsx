import { days } from "../data/days";

export default function DayList({
  completed,
  onPick,
  onBack,
}: {
  completed: Set<number>;
  onPick: (d: number) => void;
  onBack: () => void;
}) {
  return (
    <div className="screen list">
      <header className="topbar">
        <button onClick={onBack}>← Back</button>
        <h2>28-Day Challenge</h2>
      </header>
      <div className="grid">
        {days.map((d) => (
          <button
            key={d.day}
            className={"daycard " + (completed.has(d.day) ? "done" : "")}
            onClick={() => onPick(d.day)}
          >
            <span className="num">{d.day}</span>
            <span className="title">{d.title}</span>
            <span className="meta">{d.focus} · {d.bpm} BPM</span>
          </button>
        ))}
      </div>
    </div>
  );
}
