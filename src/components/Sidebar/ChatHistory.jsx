import { useChat } from "../../context/ChatContext";
import HistoryItem from "./HistoryItem";

function ChatHistory() {
  const { conversations, activeConversationId, switchConversation, deleteConversation } =
    useChat();

  const sorted = [...conversations].sort(
    (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)
  );

  return (
    <div className="chat-history">
      {sorted.map((conv) => (
        <HistoryItem
          key={conv.id}
          conversation={conv}
          isActive={conv.id === activeConversationId}
          onSelect={() => switchConversation(conv.id)}
          onDelete={() => deleteConversation(conv.id)}
        />
      ))}
    </div>
  );
}

export default ChatHistory;
