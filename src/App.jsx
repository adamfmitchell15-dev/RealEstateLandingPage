import { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import LandingPage from "./LandingPage";
import ContactPage from "./ContactPage";

export default function App() {
  const [showZipModal, setShowZipModal] = useState(false);
  const [zip, setZip] = useState("");

  const handleZipSubmit = (e) => {
    e.preventDefault();
    if (zip.trim().length === 5) {
      window.open(`https://www.zillow.com/homes/${zip}_rb/`, "_blank");
      setShowZipModal(false);
      setZip("");
    } else {
      alert("Please enter a valid 5-digit ZIP code.");
    }
  };

  return (
    <>
      {/* NAVIGATION */}
      <nav className="navbar">
        <div className="nav-logo">Central Alabama Living</div>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li>
            <button className="zip-btn" onClick={() => setShowZipModal(true)}>
              Homes in Your Area
            </button>
          </li>
          <li><Link to="/contact">Contact Me</Link></li>
        </ul>
      </nav>

      {/* ZIP SEARCH MODAL */}
      {showZipModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Search Homes Near You</h3>
            <p>Enter your ZIP code to view listings on Zillow.</p>

            <form onSubmit={handleZipSubmit} className="zip-form">
              <input
                type="text"
                placeholder="ZIP Code"
                value={zip}
                onChange={(e) => setZip(e.target.value)}
                maxLength="5"
                required
              />
              <button type="submit">Search</button>
            </form>

            <button className="close-btn" onClick={() => setShowZipModal(false)}>
              Close
            </button>
          </div>
        </div>
      )}

      {/* ROUTES */}
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </>
  );
}
