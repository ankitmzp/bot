import { FaBars, FaRobot } from "react-icons/fa";
import UserProfile from "./UserProfile";
import "../../styles/navbar.css";

function Navbar({ sidebarCollapsed, onToggleSidebar }) {
  return (
    <header className="navbar">
      <div className="navbar-left">
        <button
          type="button"
          className="sidebar-toggle-btn"
          onClick={onToggleSidebar}
          aria-label={sidebarCollapsed ? "Show sidebar" : "Hide sidebar"}
          title={sidebarCollapsed ? "Show sidebar" : "Hide sidebar"}
        >
          <FaBars />
        </button>

        <div className="navbar-logo">
          <FaRobot className="logo-icon" />
          <h1>AI Assistant</h1>
        </div>
      </div>

      <div className="navbar-actions">
        <UserProfile />
      </div>
    </header>
  );
}

export default Navbar;
