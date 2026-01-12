"use client";

import { useState, useEffect, useRef } from "react";
import { Send, User } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/router";
import AssistantLogo from "@/public/assets/images/homefeature_logo/AssistantLogo.svg";
import { preprocessReportContent } from "@/utils/reportUtils";
import { useTheme } from "@/context/ThemeContext";
import UpgradeModal from "../UpgradeReport";  // <— your shared modal
import styled from "styled-components";

const ScrollBar = styled.div`
  .thin-scrollbar::-webkit-scrollbar { width: 4px; }
  .thin-scrollbar::-webkit-scrollbar-track { background: #f1f1f1; }
  .thin-scrollbar::-webkit-scrollbar-thumb { background: #888; border-radius: 10px; }
  .thin-scrollbar::-webkit-scrollbar-thumb:hover { background: #555; }
`;

export default function Rag({
  ideaId,
  reportId,
  accessLevel,
  paidCredits = 0,
  onGenerateAdvanced,   // pass in a prop that calls your advanced-report flow & deducts credits
}) {
  const router = useRouter();
  const [token, setToken] = useState(null);
  const messagesEndRef = useRef(null);
  const { theme } = useTheme();

  // Chat state
  const [messages, setMessages] = useState(() => {
    if (!reportId) return [{ role: "bot", content: "Hello! How can I assist you today?" }];
    const saved = typeof window !== "undefined" ? sessionStorage.getItem(`chat_${reportId}`) : null;
    return saved ? JSON.parse(saved) : [{ role: "bot", content: "Hello! How can I assist you today?" }];
  });
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [isNewMessage, setIsNewMessage] = useState(false);

  // Modal state
  const [isModalOpen, setModalOpen] = useState(false);

  // auto-open modal if free
  useEffect(() => {
    if (accessLevel === "free") {
      setModalOpen(true);
    }
  }, [accessLevel]);

  // persist messages & scroll
  useEffect(() => {
    if (reportId && typeof window !== "undefined") {
      sessionStorage.setItem(`chat_${reportId}`, JSON.stringify(messages));
    }
    if (isNewMessage) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
      setIsNewMessage(false);
    }
  }, [messages, reportId, isNewMessage]);

  // load token
  useEffect(() => {
    if (typeof window !== "undefined") {
      setToken(localStorage.getItem("token"));
    }
  }, []);

  // send chat message
  const sendMessage = async () => {
    if (!input.trim() || loading || !token) return;
    const newMsg = { role: "user", content: input };
    setMessages((m) => [...m, newMsg, { role: "bot", content: "Thinking..." }]);
    setInput(""); setLoading(true); setIsNewMessage(true);

    if (!ideaId || !reportId) {
      setMessages((m) => [...m.slice(0, -1), { role: "bot", content: "Missing IDs." }]);
      setLoading(false);
      return;
    }

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/chat/ask`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          query: input,
          userideasId: ideaId,
          reportId,
          chat_history: messages,
        }),
      });
      const data = await res.json();
      const processed = preprocessReportContent(data.response);
      setMessages((m) => [...m.slice(0, -1), { role: "bot", content: processed.content, sources: processed.sources }]);
    } catch (err) {
      console.error(err);
      setMessages((m) => [...m.slice(0, -1), { role: "bot", content: "Error. Try again." }]);
    } finally {
      setLoading(false);
    }
  };

  // wrapper for advanced-report
  const handleGenerateAdvanced = async () => {
    await onGenerateAdvanced();     // parent should deduct credit & regenerate report/chat
    setModalOpen(false);
  };

  return (
    <div className="flex flex-col h-screen w-full text-black relative">
      {/* Chat window */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 thin-scrollbar">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
            <div className={`flex flex-col gap-2 p-3 rounded-lg max-w-[80%]
                ${msg.role === "user" ? "bg-purple-600 text-white" : "bg-purple-300 text-black"}`}>
              {msg.role === "bot" && (
                <Image src={AssistantLogo} alt="logo" width={20} height={20} className="w-5 h-5"/>
              )}
              <span
                className="text-sm"
                dangerouslySetInnerHTML={{ __html: msg.content }}
              />
              {msg.role === "user" && <User className="w-5 h-5 text-white" />}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} style={{ minHeight: 1 }} />
      </div>

      {/* Footer: chat input or upgrade button */}
      <div className={`${theme==="light"?"bg-white":"bg-[#060b14]"} p-3 sticky bottom-0 w-full sm:p-4 flex items-center gap-2`}>
        {accessLevel === "paid" ? (
          <>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message..."
              className="flex-1 p-2 sm:p-3 rounded-lg bg-gray-200 text-black placeholder-gray-500 focus:outline-none"
              onKeyDown={(e) => e.key==="Enter" && sendMessage()}
            />
            <button
              onClick={sendMessage}
              className="p-2 sm:p-3 bg-purple-600 rounded-lg hover:bg-purple-500 transition"
            >
              <Send className="w-5 h-5 text-white"/>
            </button>
          </>
        ) : (
          <button
            onClick={() => setModalOpen(true)}
            className="w-full py-2 rounded-lg bg-purple-600 text-white hover:bg-purple-500 transition text-sm"
          >
            Upgrade Now
          </button>
        )}
      </div>

      {/* Shared Upgrade Modal */}
      <UpgradeModal
        isOpen={isModalOpen}
        onClose={() => setModalOpen(false)}
        paidCredits={paidCredits}
        onGenerateAdvanced={handleGenerateAdvanced}
      />

      <ScrollBar />
    </div>
  );
}
