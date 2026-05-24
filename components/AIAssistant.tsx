"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Send, Minimize2 } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Welcome to Bhati Jewels. I am your personal jewellery concierge. How may I assist you in finding the perfect piece today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage }),
      });

      if (!response.ok) throw new Error("Network response was not ok");

      const data = await response.json();
      setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "I apologize, but I am currently unable to process your request. Please try again later.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-[#111] border border-[#C9A84C] flex items-center justify-center text-[#C9A84C] gold-glow z-50 overflow-hidden group"
            aria-label="Open AI Assistant"
          >
            <div className="absolute inset-0 bg-[#C9A84C] opacity-0 group-hover:opacity-10 transition-opacity"></div>
            <Sparkles size={24} className="group-hover:animate-pulse" />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed bottom-6 right-6 w-[360px] h-[550px] max-h-[85vh] glass-dark border border border-[rgba(201,168,76,0.3)] rounded-xl flex flex-col shadow-2xl z-50 overflow-hidden"
          >
            <div className="bg-[#0A0A0A] border-b border-[rgba(201,168,76,0.2)] p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#1A1A1A] border border-[#C9A84C] flex items-center justify-center text-[#C9A84C]">
                  <Sparkles size={16} />
                </div>
                <div>
                  <h3 className="font-cinzel text-sm tracking-wider text-[#C9A84C]">
                    Bhati Concierge
                  </h3>
                  <p className="text-[10px] text-[#888] font-inter">
                    Personal AI Assistant
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-[#888] hover:text-[#C9A84C] p-1 transition-colors"
                >
                  <Minimize2 size={18} />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 bg-[#0A0A0A]/50 custom-scrollbar">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] p-3 rounded-lg text-sm font-inter leading-relaxed ${
                      msg.role === "user"
                        ? "bg-[#1A1A1A] border border-[rgba(201,168,76,0.2)] text-[#F5F0E8] rounded-tr-none"
                        : "bg-transparent border border-transparent text-[#B8A88A]"
                    }`}
                  >
                    {msg.role === "assistant" && (
                      <div className="flex items-center gap-2 mb-1">
                        <Sparkles size={12} className="text-[#C9A84C]" />
                        <span className="font-cinzel text-[10px] tracking-wider text-[#C9A84C]">
                          Concierge
                        </span>
                      </div>
                    )}
                    <p className="whitespace-pre-wrap">{msg.content}</p>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="text-[#888] text-sm flex items-center gap-2">
                    <div
                      className="w-1.5 h-1.5 bg-[#C9A84C] rounded-full animate-bounce"
                      style={{ animationDelay: "0ms" }}
                    ></div>
                    <div
                      className="w-1.5 h-1.5 bg-[#C9A84C] rounded-full animate-bounce"
                      style={{ animationDelay: "150ms" }}
                    ></div>
                    <div
                      className="w-1.5 h-1.5 bg-[#C9A84C] rounded-full animate-bounce"
                      style={{ animationDelay: "300ms" }}
                    ></div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="bg-[#0A0A0A] border-t border-[rgba(201,168,76,0.2)] p-3">
              <form onSubmit={handleSend} className="relative flex items-center">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about our collections..."
                  className="w-full bg-[#111] border border-[rgba(201,168,76,0.3)] rounded-full py-3 pl-4 pr-12 text-sm text-[#F5F0E8] placeholder:text-[#555] focus:outline-none focus:border-[#C9A84C] transition-colors"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className="absolute right-2 w-8 h-8 rounded-full bg-[#C9A84C] text-black flex items-center justify-center disabled:opacity-50 disabled:bg-[#333] disabled:text-[#888] transition-all hover:bg-[#E4C97E]"
                >
                  <Send size={14} className="ml-0.5" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
