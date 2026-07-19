import ThemeToggle from "../common/ThemeToggle";
import MessageList from "./MessageList";
import ChatInput from "./ChatInput";

function ChatContainer() {
  return (
    <div className="chat-container">
      <header className="chat-header">
        <span className="chat-header-title">🤖 AI Assistant</span>
        <ThemeToggle />
      </header>

      <MessageList />
      <ChatInput />
    </div>
  );
}

export default ChatContainer;
