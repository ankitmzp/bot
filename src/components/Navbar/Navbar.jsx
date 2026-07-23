import LogoutButton from "./LogoutButton";
import { FaRobot } from "react-icons/fa";

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-logo">
        <FaRobot className="logo-icon" />
        <h1>AI Assistant</h1>
      </div>

      <div className="navbar-actions">
        <LogoutButton />
      </div>
    </header>
  );
}

export default Navbar;