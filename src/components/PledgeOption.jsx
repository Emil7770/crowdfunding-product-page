import { useState } from "react";

export default function PledgeOption({ reward, left, selected, onSelect, onConfirm }) {
  const [amount, setAmount] = useState(String(reward.min));
  const [error, setError] = useState("");

  const isReward = reward.id !== "none";
  const out = isReward && left === 0;

  function handleContinue() {
    const value = Number(amount);
    if (value < reward.min || value % 1 !== 0) {
      setError("Please enter a whole number of at least $" + reward.min);
      return;
    }
    setError("");
    onConfirm(reward.id, value);
  }

  const className = "option" + (out ? " out" : "") + (selected ? " selected" : "");

  return (
    <div className={className} id={"option-" + reward.id}>
      <label className="option-label">
        <input
          type="radio"
          name="pledge"
          checked={selected}
          disabled={out}
          onChange={() => onSelect(reward.id)}
        />
        <span className="option-name">{reward.name}</span>
        {isReward && <span className="cyan">Pledge ${reward.min} or more</span>}
      </label>
      <p className="gray">{reward.desc}</p>
      {isReward && (
        <p>
          <span className="big">{left}</span> <span className="gray">left</span>
        </p>
      )}

      {selected && !out && (
        <div className="panel">
          <p className="gray">Enter your pledge</p>
          <div className="panel-row">
            <div className="amount">
              $
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </div>
            <button className="button" onClick={handleContinue}>Continue</button>
          </div>
          <p className="error">{error}</p>
        </div>
      )}
    </div>
  );
}
