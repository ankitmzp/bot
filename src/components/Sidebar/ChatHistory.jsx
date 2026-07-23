import { useChat } from "../../context/ChatContext";
import HistoryItem from "./HistoryItem";

function ChatHistory({ query = "" }) {
  const { conversations, activeConversationId, switchConversation, deleteConversation } =
    useChat();

  const normalizedQuery = query.trim().toLowerCase();
  const filtered = normalizedQuery
    ? conversations.filter((conv) => conv.title.toLowerCase().includes(normalizedQuery))
    : conversations;

  const sorted = [...filtered].sort(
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

      {sorted.length === 0 && (
        <p className="chat-history-empty">No matching chats</p>
      )}
    </div>
  );
}

export default ChatHistory;
