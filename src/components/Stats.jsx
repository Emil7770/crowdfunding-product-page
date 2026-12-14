import { GOAL } from "../data/rewards";

export default function Stats({ raised, backers }) {
  const percent = Math.min((raised / GOAL) * 100, 100);

  return (
    <section className="card stats">
      <div className="stats-row">
        <div className="stat">
          <h2>${raised.toLocaleString("en-US")}</h2>
          <p className="gray">of $100,000 backed</p>
        </div>
        <div className="stat">
          <h2>{backers.toLocaleString("en-US")}</h2>
          <p className="gray">total backers</p>
        </div>
        <div className="stat">
          <h2>56</h2>
          <p className="gray">days left</p>
        </div>
      </div>
      <div className="progress">
        <div className="progress-bar" id="progressBar" style={{ width: percent + "%" }} />
      </div>
    </section>
  );
}
