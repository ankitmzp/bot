import { FaPlus } from "react-icons/fa";
import { useChat } from "../../context/ChatContext";

function NewChatButton() {
  const { startNewChat } = useChat();

  return (
    <button className="new-chat-btn" onClick={startNewChat}>
      <FaPlus /> New Chat
    </button>
  );
}

export default NewChatButton;
