import { rewards } from "../data/rewards";

export default function About({ left, onSelect }) {
  return (
    <section className="card about">
      <h3 className="about-title">About this project</h3>
      <p className="gray">
        The Mastercraft Bamboo Monitor Riser is a sturdy and stylish platform that elevates your screen
        to a more comfortable viewing height. Placing your monitor at eye level has the potential to improve
        your posture and make you more comfortable while at work, helping you stay focused on the task at hand.
      </p>
      <p className="gray">
        Featuring artisan craftsmanship, the simplicity of design creates extra desk space below your computer
        to allow notepads, pens, and USB sticks to be stored under the stand.
      </p>

      {rewards.map((r) => {
        const out = left[r.id] === 0;
        return (
          <div className={"reward" + (out ? " out" : "")} key={r.id} id={"reward-" + r.id}>
            <div className="reward-top">
              <h4>{r.name}</h4>
              <p className="cyan">Pledge ${r.min} or more</p>
            </div>
            <p className="gray">{r.desc}</p>
            <div className="reward-bottom">
              <p>
                <span className="big">{left[r.id]}</span> <span className="gray">left</span>
              </p>
              <button className="button" disabled={out} onClick={() => onSelect(r.id)}>
                {out ? "Out of Stock" : "Select Reward"}
              </button>
            </div>
          </div>
        );
      })}
    </section>
  );
}
