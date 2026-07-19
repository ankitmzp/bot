import { useState } from "react";
import { useChat } from "../../context/ChatContext";
import { sendMessage } from "../../services/ChatService";

function ChatInput() {
  const [text, setText] = useState("");

  const {
    messages,
    addMessage,
    loading,
    setLoading,
  } = useChat();

  const handleSend = async () => {
    if (!text.trim()) return;

    const userMessage = {
      id: Date.now(),
      role: "user",
      text,
      timestamp: new Date(),
    };

    addMessage(userMessage);

    const currentMessage = text;
    setText("");

    try {
      setLoading(true);

      const response = await sendMessage(currentMessage, messages);

      addMessage({
        id: Date.now() + 1,
        role: "assistant",
        text: response.reply,
        timestamp: new Date(),
      });
    } catch (error) {
      addMessage({
        id: Date.now() + 1,
        role: "assistant",
        text: "Something went wrong. Please try again.",
        timestamp: new Date(),
      });

      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="chat-input-container">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type your message..."
      />

      <button
        onClick={handleSend}
        disabled={loading}
      >
        {loading ? "Sending..." : "Send"}
      </button>
    </div>
  );
}

export default ChatInput;