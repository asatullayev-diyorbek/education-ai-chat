import { useState, useEffect } from "react";
import { saveToLocalStorage, loadFromLocalStorage } from "../utils/localStorage";

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

interface ChatSession {
  subject: string;
  messages: Message[];
  lastUpdated: Date;
}

export const useChatHistory = () => {
  const [chatHistory, setChatHistory] = useState<ChatSession[]>([]);

  useEffect(() => {
    const saved = loadFromLocalStorage("eduai_chat_history");
    if (saved) {
      setChatHistory(
        saved.map((chat: any) => ({
          ...chat,
          messages: chat.messages.map((msg: any) => ({
            ...msg,
            timestamp: new Date(msg.timestamp),
          })),
          lastUpdated: new Date(chat.lastUpdated),
        }))
      );
    }
  }, []);

  const saveChat = (subject: string, messages: Message[]) => {
    setChatHistory((prev) => {
      const updated = prev.filter((c) => c.subject !== subject);
      updated.push({ subject, messages, lastUpdated: new Date() });
      saveToLocalStorage("eduai_chat_history", updated);
      return updated;
    });
  };

  const getChatBySubject = (subject: string) => {
    return chatHistory.find((c) => c.subject === subject) || null;
  };

  const clearSubjectChat = (subject: string) => {
    setChatHistory((prev) => {
      const updated = prev.filter((c) => c.subject !== subject);
      saveToLocalStorage("eduai_chat_history", updated);
      return updated;
    });
  };

  const clearHistory = () => {
    setChatHistory([]);
    saveToLocalStorage("eduai_chat_history", []);
  };

  return { chatHistory, saveChat, getChatBySubject, clearSubjectChat, clearHistory };
};
