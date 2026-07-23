import { FaArrowUp, FaMicrophone } from "react-icons/fa";
import { useChat } from "../../context/ChatContext";
import { sendMessage } from "../../api/chatApi";
import { useSpeechRecognition } from "../../hooks/useSpeechRecognition";

function ChatInput({ text, setText }) {
  const { addMessage, loading, setLoading } = useChat();

  const {
    isSupported: isMicSupported,
    isListening,
    startListening,
    stopListening,
  } = useSpeechRecognition(setText);

  const handleSend = async () => {
    if (!text.trim() || loading) return;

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

      const response = await sendMessage(currentMessage);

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

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSend();
    }
  };

  const toggleListening = () => {
    if (isListening) {
      stopListening();
    } else {
      setText("");
      startListening();
    }
  };

  return (
    <div className="chat-input-container">
      <div className="chat-input-pill">
        <button
          type="button"
          className={`icon-btn mic-btn ${isListening ? "listening" : ""}`}
          onClick={toggleListening}
          disabled={!isMicSupported}
          title={
            isMicSupported
              ? isListening
                ? "Stop listening"
                : "Speak your message"
              : "Voice input not supported in this browser"
          }
          aria-label="Toggle voice input"
        >
          <FaMicrophone />
        </button>

        <input
          className="chat-input-field"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Message AI Assistant..."
        />

        <button
          type="button"
          className="icon-btn send-btn"
          onClick={handleSend}
          disabled={loading || !text.trim()}
          aria-label={loading ? "Sending message" : "Send message"}
        >
          <FaArrowUp />
        </button>
      </div>
    </div>
  );
}

export default ChatInput;
