export default function Home({ completed, onStart }: { completed: number; onStart: () => void }) {
  return (
    <div className="screen home">
      <div className="hero">
        <h1>JUSTFIT</h1>
        <p className="tag">28-day bed rhythm challenge</p>
        <p className="sub">DDR-style scoring · timed bed calisthenics · punk rock soundtrack</p>
        <div className="progress">
          <div className="bar" style={{ width: `${(completed / 28) * 100}%` }} />
        </div>
        <p className="stat">{completed} / 28 days complete</p>
        <button className="cta" onClick={onStart}>ENTER THE PIT</button>
      </div>
    </div>
  );
}
