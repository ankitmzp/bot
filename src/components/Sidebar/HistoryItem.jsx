import { FaTrash } from "react-icons/fa";

function HistoryItem({ conversation, isActive, onSelect, onDelete }) {
  return (
    <div
      className={`history-item ${isActive ? "active" : ""}`}
      onClick={onSelect}
    >
      <span className="history-item-title">{conversation.title}</span>
      <button
        className="history-item-delete"
        onClick={(e) => {
          e.stopPropagation();
          onDelete();
        }}
        aria-label="Delete chat"
        title="Delete chat"
      >
        <FaTrash />
      </button>
    </div>
  );
}

export default HistoryItem;
