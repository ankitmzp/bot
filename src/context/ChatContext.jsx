import { createContext, useContext, useState } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

const ChatContext = createContext();

const STORAGE_KEY = "ai-assistant-chats";

function createEmptyConversation() {
  const now = new Date().toISOString();

  return {
    id: `conv_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    title: "New Chat",
    messages: [
      {
        id: 1,
        role: "assistant",
        text: "Hello! How can I help you today?",
        timestamp: now,
      },
    ],
    createdAt: now,
    updatedAt: now,
  };
}

function getInitialState() {
  const conversation = createEmptyConversation();
  return {
    conversations: [conversation],
    activeConversationId: conversation.id,
  };
}

export function ChatProvider({ children }) {
  const [state, setState] = useLocalStorage(STORAGE_KEY, getInitialState);
  const [loading, setLoading] = useState(false);

  const activeConversation =
    state.conversations.find((c) => c.id === state.activeConversationId) ??
    state.conversations[0];

  const messages = activeConversation?.messages ?? [];

  const addMessage = (message) => {
    setState((prev) => ({
      ...prev,
      conversations: prev.conversations.map((conv) => {
        if (conv.id !== prev.activeConversationId) return conv;

        const isFirstUserMessage =
          conv.title === "New Chat" && message.role === "user";

        return {
          ...conv,
          title: isFirstUserMessage
            ? message.text.slice(0, 40) +
              (message.text.length > 40 ? "…" : "")
            : conv.title,
          messages: [...conv.messages, message],
          updatedAt: new Date().toISOString(),
        };
      }),
    }));
  };

  const startNewChat = () => {
    const conversation = createEmptyConversation();
    setState((prev) => ({
      conversations: [conversation, ...prev.conversations],
      activeConversationId: conversation.id,
    }));
  };

  const switchConversation = (id) => {
    setState((prev) => ({ ...prev, activeConversationId: id }));
  };

  const deleteConversation = (id) => {
    setState((prev) => {
      const remaining = prev.conversations.filter((c) => c.id !== id);

      if (remaining.length === 0) {
        const conversation = createEmptyConversation();
        return {
          conversations: [conversation],
          activeConversationId: conversation.id,
        };
      }

      const activeConversationId =
        prev.activeConversationId === id
          ? remaining[0].id
          : prev.activeConversationId;

      return { conversations: remaining, activeConversationId };
    });
  };

  return (
    <ChatContext.Provider
      value={{
        messages,
        addMessage,
        loading,
        setLoading,
        conversations: state.conversations,
        activeConversationId: state.activeConversationId,
        startNewChat,
        switchConversation,
        deleteConversation,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
}

export function useChat() {
  return useContext(ChatContext);
}
