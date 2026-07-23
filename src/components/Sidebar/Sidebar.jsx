import { useState } from "react";
import { FaSearch } from "react-icons/fa";
import NewChatButton from "./NewChatButton";
import ChatHistory from "./ChatHistory";
import "../../styles/Sidebar.css";

function Sidebar({ collapsed }) {
  const [query, setQuery] = useState("");

  return (
    <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      <NewChatButton />

      <div className="sidebar-search">
        <FaSearch className="sidebar-search-icon" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search chats"
          aria-label="Search chat history"
        />
      </div>

      <div className="sidebar-section-label">Recents</div>

      <ChatHistory query={query} />
    </aside>
  );
}

export default Sidebar;
