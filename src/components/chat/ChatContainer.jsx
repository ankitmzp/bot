import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";
import ThemeToggle from "../common/ThemeToggle";
import MessageList from "./MessageList";
import ChatInput from "./ChatInput";
import EmptyState from "./EmptyState";
import { useChat } from "../../context/ChatContext";

function ChatContainer() {
  const { messages, loading, activeConversationId } = useChat();
  const [text, setText] = useState("");
  const [renderedConversationId, setRenderedConversationId] = useState(activeConversationId);

  if (activeConversationId !== renderedConversationId) {
    setRenderedConversationId(activeConversationId);
    setText("");
  }

  const hasUserMessage = messages.some((message) => message.role === "user");

  return (
    <div className="chat-container">
      <header className="chat-header">
        <span className="chat-header-title">
          AI Assistant <FaChevronDown className="chat-header-caret" />
        </span>
        <ThemeToggle />
      </header>

      {hasUserMessage ? (
        <>
          <MessageList />
          <ChatInput text={text} setText={setText} />
        </>
      ) : (
        <EmptyState text={text} setText={setText} loading={loading} />
      )}
    </div>
  );
}

export default ChatContainer;
