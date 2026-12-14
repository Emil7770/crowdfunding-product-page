export default function Intro({ bookmarked, onBack, onToggleBookmark }) {
  return (
    <section className="card intro">
      <div className="badge">M</div>
      <h1>Mastercraft Bamboo Monitor Riser</h1>
      <p className="gray">
        A beautiful &amp; handcrafted monitor stand to reduce neck and eye strain.
      </p>
      <div className="intro-buttons">
        <button className="button" onClick={onBack}>Back this project</button>
        <button
          className={"bookmark" + (bookmarked ? " active" : "")}
          id="bookmarkButton"
          onClick={onToggleBookmark}
        >
          <svg width="56" height="56" viewBox="0 0 56 56">
            <circle cx="28" cy="28" r="28" fill={bookmarked ? "#3cb3ab" : "#2F2F2F"} />
            <path d="M23 19v18l5-5.058L33 37V19z" fill={bookmarked ? "white" : "#B1B1B1"} />
          </svg>
          <span className="bookmark-text">{bookmarked ? "Bookmarked" : "Bookmark"}</span>
        </button>
      </div>
    </section>
  );
}
