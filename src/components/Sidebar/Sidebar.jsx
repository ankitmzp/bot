import NewChatButton from "./NewChatButton";
import ChatHistory from "./ChatHistory";
import "../../styles/Sidebar.css";

function Sidebar() {
  return (
    <aside className="sidebar">
      <NewChatButton />
      <ChatHistory />
    </aside>
  );
}

export default Sidebar;
