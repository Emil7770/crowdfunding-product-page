import PledgeOption from "./PledgeOption";
import { noReward, rewards } from "../data/rewards";

export default function PledgeModal({ left, selected, onSelect, onConfirm, onClose }) {
  return (
    <div className="backdrop" id="modalBackdrop">
      <div className="modal">
        <button className="close" onClick={onClose}>
          <svg width="14" height="14" viewBox="0 0 14 14">
            <path
              d="M11.3 0l2.1 2.1-4.6 4.6 4.6 4.6-2.1 2.1-4.6-4.6-4.6 4.6L0 11.3l4.6-4.6L0 2.1 2.1 0l4.6 4.6z"
              fill="#999"
            />
          </svg>
        </button>
        <h3 className="modal-title">Back this project</h3>
        <p className="gray">
          Want to support us in bringing Mastercraft Bamboo Monitor Riser out in the world?
        </p>

        {[noReward, ...rewards].map((r) => (
          <PledgeOption
            key={r.id}
            reward={r}
            left={left[r.id]}
            selected={selected === r.id}
            onSelect={onSelect}
            onConfirm={onConfirm}
          />
        ))}
      </div>
    </div>
  );
}
