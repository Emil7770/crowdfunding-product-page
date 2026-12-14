export default function Header({ menuOpen, onToggleMenu }) {
  return (
    <header className="hero">
      <div className="nav">
        <a className="logo" href="#">crowdfund</a>
        <button className="menu-button" onClick={onToggleMenu}>
          <svg width="16" height="15" viewBox="0 0 16 15">
            <path d="M0 0h16v3H0zM0 6h16v3H0zM0 12h16v3H0z" fill="white" />
          </svg>
        </button>
        <ul className={"menu" + (menuOpen ? " open" : "")} id="menu">
          <li><a href="#">About</a></li>
          <li><a href="#">Discover</a></li>
          <li><a href="#">Get Started</a></li>
        </ul>
      </div>
    </header>
  );
}
