import { formatTime } from "../../utils/formatTime";

function MessageTime({ timestamp }) {
  return <span className="message-time">{formatTime(timestamp)}</span>;
}

export default MessageTime;
