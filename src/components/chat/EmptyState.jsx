import ChatInput from "./ChatInput";

const SUGGESTIONS = [
  "Explain a concept",
  "Write code",
  "Summarize text",
  "Brainstorm ideas",
];

function EmptyState({ text, setText, loading }) {
  return (
    <div className="empty-state">
      <h2 className="empty-state-title">What can I help with?</h2>

      <div className="empty-state-input">
        <ChatInput text={text} setText={setText} />
      </div>

      <div className="empty-state-suggestions">
        {SUGGESTIONS.map((suggestion) => (
          <button
            key={suggestion}
            type="button"
            className="suggestion-chip"
            disabled={loading}
            onClick={() => setText(suggestion)}
          >
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  );
}

export default EmptyState;
