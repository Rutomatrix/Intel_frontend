import { useState, useEffect } from "react";
import rutomatrixLogo from "../../assets/images/rutomatrix.png";
import tessolveLogo from "../../assets/images/tessolve.png";
import "./Navbar.css";
import { ChevronLeft, Monitor } from "lucide-react";

const Navbar = ({ isDarkTheme, toggleTheme, userData }) => {
  const [deviceDetails, setDeviceDetails] = useState(null);

  const handleBackToDashboard = () => {
    window.location.href = "http://127.0.0.1:5000/dashboard";
  };

  useEffect(() => {
    if (userData && userData.device_id) {
      setDeviceDetails(userData);
      console.log("Navbar received device data:", userData);
    }
  }, [userData]);

  return (
    <div className={`navbar-container ${isDarkTheme ? "dark" : ""}`}>
      <header className="navbar1">
        <div className="navbar-left">
          <img src={rutomatrixLogo} alt="Rutomatrix Logo" className="logo" />
        </div>
        <div className="navbar-right">
          <button className="back-button" onClick={handleBackToDashboard}>
            <ChevronLeft size={20} className="back-icon" />
            <span className="back-text">Back to Devices</span>
          </button>

          {deviceDetails ? (
            <div className="device-info-container">
              <div className="device-details">
                <span className="device-name">
                  Device: {deviceDetails.device_id}
                </span>
              </div>
            </div>
          ) : (
            <div className="device-error">
              No device selected
            </div>
          )}
          
          <img src={tessolveLogo} alt="Tessolve Logo" className="logo" />
        </div>
      </header>
    </div>
  );
};

export default Navbar;