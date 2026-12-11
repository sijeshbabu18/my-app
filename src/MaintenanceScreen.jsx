import { useState } from "react";
import "./MaintenanceScreen.css";
import errorBackgroundLogo from "./assets/error_background_logo.png";
import Modal from "./components/Modal";

const SampleResponsiveSvg = (props) => (
  <svg
    viewBox="0 0 240 120"
    preserveAspectRatio="xMidYMid meet"
    {...props}
  >
    <rect x="1" y="1" width="238" height="118" rx="18" fill="#eaf2ff" />
    <circle cx="70" cy="60" r="30" fill="#174ea6" />
    <path
      d="M56 60l10 10 19-21"
      fill="none"
      stroke="#fff"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="6"
    />
    <rect x="120" y="43" width="88" height="10" rx="5" fill="#174ea6" />
    <rect x="120" y="63" width="64" height="8" rx="4" fill="#8aaee8" />
  </svg>
);

const MaintenanceScreen = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="container">
      <div className="screen-content">
        <img
          className="logo"
          src={`${process.env.PUBLIC_URL}/Aadhaar_Logo.svg`}
          alt="Aadhaar logo"
        />
        <h1 className="title">Maintenance Screen</h1>
        <p className="subtitle">This is a simple maintenance screen.</p>
        <SampleResponsiveSvg
          className="responsive-svg-example"
          role="img"
          aria-label="Responsive SVG example"
        />
        <button
          className="open-modal-button"
          type="button"
          onClick={() => setIsModalOpen(true)}
        >
          Show maintenance details
        </button>
      </div>

      <Modal
        isOpen={isModalOpen}
        title="Maintenance in progress"
        onClose={() => setIsModalOpen(false)}
      >
        <div className="maintenance-modal-content">
          <p>We are working to improve the service. Please check back soon.</p>
          <div className="maintenance-modal-grid">
            <strong>Status</strong>
            <span>Temporarily unavailable</span>
            <strong>What to do</strong>
            <span>Your information is safe. Try again later.</span>
          </div>
        </div>
      </Modal>

      <img
        className="background-logo"
        src={errorBackgroundLogo}
        alt=""
        aria-hidden="true"
      />

      {/* <div className="bottomcard">
        <div className="bottomcarditem">
          <p>This is an item in the bottom card.</p>
        </div>
      </div> */}
    </div>
  );
};

export default MaintenanceScreen;
