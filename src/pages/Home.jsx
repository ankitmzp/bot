import MainLayout from "../Layouts/MainLayout";
import ChatContainer from "../components/chat/ChatContainer";
import { ChatProvider } from "../context/ChatContext";

function Home() {
  return (
    <ChatProvider>
      <MainLayout>
        <ChatContainer />
      </MainLayout>
    </ChatProvider>
  );
}

export default Home;