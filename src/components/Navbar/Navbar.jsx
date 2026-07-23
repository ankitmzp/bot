import { FaRobot } from "react-icons/fa";
import UserProfile from "./UserProfile";
import "../../styles/navbar.css";

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-logo">
        <FaRobot className="logo-icon" />
        <h1>AI Assistant</h1>
      </div>

      <div className="navbar-actions">
        <UserProfile />
      </div>
    </header>
  );
}

export default Navbar;
