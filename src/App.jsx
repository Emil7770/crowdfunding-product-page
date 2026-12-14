import { useEffect, useState } from "react";
import Header from "./components/Header";
import Intro from "./components/Intro";
import Stats from "./components/Stats";
import About from "./components/About";
import PledgeModal from "./components/PledgeModal";
import SuccessModal from "./components/SuccessModal";

export default function App() {
  const [raised, setRaised] = useState(89914);
  const [backers, setBackers] = useState(5007);
  const [left, setLeft] = useState({ bamboo: 101, black: 64, mahogany: 0 });
  const [bookmarked, setBookmarked] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [success, setSuccess] = useState(false);

  // lock page scroll while a modal is open
  useEffect(() => {
    document.body.style.overflow = modalOpen || success ? "hidden" : "auto";
  }, [modalOpen, success]);

  function openModal(id = null) {
    setSelected(id);
    setModalOpen(true);
  }

  function closeModal() {
    setModalOpen(false);
    setSelected(null);
  }

  function confirmPledge(id, amount) {
    setRaised((r) => r + amount);
    setBackers((b) => b + 1);
    if (id !== "none") {
      setLeft((l) => ({ ...l, [id]: l[id] - 1 }));
    }
    closeModal();
    setSuccess(true);
  }

  function closeSuccess() {
    setSuccess(false);
    window.scrollTo(0, 0);
  }

  return (
    <>
      <Header menuOpen={menuOpen} onToggleMenu={() => setMenuOpen((o) => !o)} />

      <main className="container">
        <Intro
          bookmarked={bookmarked}
          onBack={() => openModal()}
          onToggleBookmark={() => setBookmarked((b) => !b)}
        />
        <Stats raised={raised} backers={backers} />
        <About left={left} onSelect={openModal} />
      </main>

      {modalOpen && (
        <PledgeModal
          left={left}
          selected={selected}
          onSelect={setSelected}
          onConfirm={confirmPledge}
          onClose={closeModal}
        />
      )}
      {success && <SuccessModal onClose={closeSuccess} />}
    </>
  );
}
