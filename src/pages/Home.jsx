import { ChatProvider } from "../context/ChatContext";
import ChatContainer from "../components/chat/ChatContainer";

function Home() {
  return (
    <div className="home-page">
      <ChatProvider>
        <ChatContainer />
      </ChatProvider>
    </div>
  );
}

export default Home;
