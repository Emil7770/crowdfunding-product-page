export default function SuccessModal({ onClose }) {
  return (
    <div className="backdrop" id="successBackdrop">
      <div className="modal success">
        <svg width="64" height="64" viewBox="0 0 64 64">
          <circle cx="32" cy="32" r="32" fill="#3CB3AB" />
          <path d="M20 33l8 8 16-17" stroke="white" strokeWidth="4" fill="none" />
        </svg>
        <h3 className="modal-title">Thanks for your support!</h3>
        <p className="gray">
          Your pledge brings us one step closer to sharing Mastercraft Bamboo Monitor Riser worldwide.
          You will get an email once our campaign is completed.
        </p>
        <button className="button" onClick={onClose}>Got it!</button>
      </div>
    </div>
  );
}
