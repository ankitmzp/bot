import { FaStop, FaVolumeUp } from "react-icons/fa";
import { useSpeechSynthesis } from "../../hooks/useSpeechSynthesis";

function SpeechButton({ text }) {
  const { isSupported, isSpeaking, speak, stop } = useSpeechSynthesis();

  if (!isSupported) return null;

  return (
    <button
      type="button"
      className={`speech-btn ${isSpeaking ? "speaking" : ""}`}
      onClick={() => (isSpeaking ? stop() : speak(text))}
      title={isSpeaking ? "Stop reading" : "Read aloud"}
      aria-label={isSpeaking ? "Stop reading message" : "Read message aloud"}
    >
      {isSpeaking ? <FaStop /> : <FaVolumeUp />}
    </button>
  );
}

export default SpeechButton;
