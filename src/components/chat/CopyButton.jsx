import { useState } from "react";

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error("Copy failed:", error);
    }
  };

  return (
    <button
      className="copy-button"
      onClick={handleCopy}
      title="Copy message"
    >
      {copied ? "✅ Copied" : "📋 Copy"}
    </button>
  );
}

export default CopyButton;