import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import MessageTime from "./MessageTime";
import CopyButton from "./CopyButton";
import SpeechButton from "../Speech/SpeechButton";

function CodeBlock({ className, children }) {
  const code = String(children).replace(/\n$/, "");
  const isBlock = /language-/.test(className || "") || code.includes("\n");

  if (!isBlock) {
    return <code className="inline-code">{code}</code>;
  }

  return (
    <div className="code-block">
      <div className="code-block-header">
        <CopyButton text={code} />
      </div>
      <pre>
        <code className={className}>{code}</code>
      </pre>
    </div>
  );
}

function ChatMessage({ message }) {
  return (
    <div className={`message ${message.role}`}>
      <div className="message-content">
        <ReactMarkdown
          remarkPlugins={[remarkGfm, remarkMath]}
          rehypePlugins={[rehypeKatex]}
          components={{ code: CodeBlock }}
        >
          {message.text}
        </ReactMarkdown>
      </div>
      <div className="message-footer">
        <MessageTime timestamp={message.timestamp} />
        {message.role === "assistant" && <SpeechButton text={message.text} />}
      </div>
    </div>
  );
}

export default ChatMessage;
