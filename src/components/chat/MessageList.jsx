import { memo } from "react";
import { useChat } from "../../context/ChatContext";
import { useAutoScroll } from "../../hooks/useAutoScroll";
import ChatMessage from "./ChatMessage";
import TypingIndicator from "./TypingIndicator";

function MessageList() {
  const { messages, loading } = useChat();
  const bottomRef = useAutoScroll(messages.length + (loading ? 1 : 0));

  return (
    <div className="message-list">
      {messages.map((message) => (
        <ChatMessage key={message.id} message={message} />
      ))}

      {loading && <TypingIndicator />}

      <div ref={bottomRef} />
    </div>
  );
}

export default memo(MessageList);
