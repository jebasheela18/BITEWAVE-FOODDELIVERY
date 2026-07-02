import { ArrowUp, MessageCircle, X, Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useNotificationStore } from "../../store/useNotificationStore.js";

const SUPPORT_MESSAGES = [
  "👋 Hi there! How can we help you today?",
  "We typically reply within a few minutes.",
];

const AUTO_REPLIES = [
  "Thanks for reaching out! Our support team will get back to you shortly. 🚀",
  "Got it! We're looking into your query right now.",
  "Thanks! A support agent will respond within 5 minutes.",
  "We appreciate your patience! You can also check our FAQ at the Help Center.",
];

let replyIndex = 0;

export default function FloatingActions() {
  const [scrollVisible, setScrollVisible] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState(
    SUPPORT_MESSAGES.map((text, i) => ({ id: i, from: "support", text }))
  );
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);
  const addToast = useNotificationStore((s) => s.addToast);

  useEffect(() => {
    const onScroll = () => setScrollVisible(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Auto-scroll to latest message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  // Focus input when chat opens
  useEffect(() => {
    if (chatOpen) {
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [chatOpen]);

  const sendMessage = () => {
    const text = input.trim();
    if (!text) return;

    const userMsg = { id: Date.now(), from: "user", text };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setTyping(true);

    // Simulate a support reply after a short delay
    setTimeout(() => {
      const reply = AUTO_REPLIES[replyIndex % AUTO_REPLIES.length];
      replyIndex++;
      setTyping(false);
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, from: "support", text: reply },
      ]);
    }, 1500);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleChatToggle = () => {
    setChatOpen((v) => !v);
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {/* ── Chat panel ── */}
      {chatOpen && (
        <div className="mb-1 flex w-80 flex-col overflow-hidden rounded-[1.5rem] border border-neutral-100 bg-white shadow-2xl dark:border-neutral-700 dark:bg-neutral-900 animate-fade-in">
          {/* Header */}
          <div className="flex items-center justify-between bg-gradient-to-r from-mint to-emerald-400 px-4 py-3 text-white">
            <div className="flex items-center gap-2.5">
              <span className="relative grid h-9 w-9 place-items-center rounded-full bg-white/20">
                <MessageCircle size={18} />
                <span className="absolute right-0.5 top-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-green-400" />
              </span>
              <div>
                <p className="text-sm font-black">BiteWave Support</p>
                <p className="text-[10px] font-semibold text-white/80">Online · Replies instantly</p>
              </div>
            </div>
            <button
              type="button"
              aria-label="Close chat"
              onClick={() => setChatOpen(false)}
              className="grid h-7 w-7 place-items-center rounded-full bg-white/20 transition hover:bg-white/30"
            >
              <X size={14} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex max-h-64 flex-col gap-3 overflow-y-auto p-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-3 py-2 text-sm font-medium leading-5 ${
                    msg.from === "user"
                      ? "rounded-br-sm bg-tomato text-white"
                      : "rounded-bl-sm bg-neutral-100 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-100"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex justify-start">
                <div className="flex items-center gap-1 rounded-2xl rounded-bl-sm bg-neutral-100 px-4 py-3 dark:bg-neutral-800">
                  {[0, 150, 300].map((delay) => (
                    <span
                      key={delay}
                      className="h-1.5 w-1.5 rounded-full bg-neutral-400 animate-bounce"
                      style={{ animationDelay: `${delay}ms` }}
                    />
                  ))}
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div className="border-t border-neutral-100 p-3 dark:border-neutral-700">
            <div className="flex items-center gap-2 rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1.5 dark:border-neutral-600 dark:bg-neutral-800">
              <textarea
                ref={inputRef}
                rows={1}
                className="w-full resize-none bg-transparent text-sm font-medium outline-none placeholder:text-neutral-400 dark:text-white"
                placeholder="Type a message…"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                aria-label="Chat message input"
              />
              <button
                type="button"
                onClick={sendMessage}
                disabled={!input.trim()}
                aria-label="Send message"
                className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-tomato text-white shadow-sm transition hover:scale-105 disabled:opacity-40"
              >
                <Send size={14} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Action buttons row ── */}
      <div className="flex items-center gap-3">
        {/* Scroll-to-top button — shown only when scrolled down */}
        {scrollVisible && (
          <button
            type="button"
            id="scroll-to-top-btn"
            className="grid h-12 w-12 place-items-center rounded-full bg-ink text-white shadow-soft transition hover:scale-105 dark:bg-white dark:text-ink"
            aria-label="Scroll to top"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <ArrowUp size={20} />
          </button>
        )}

        {/* Chat toggle button */}
        <button
          type="button"
          id="floating-chat-btn"
          aria-label={chatOpen ? "Close support chat" : "Open support chat"}
          onClick={handleChatToggle}
          className="grid h-12 w-12 place-items-center rounded-full bg-mint text-white shadow-soft transition hover:scale-105"
        >
          {chatOpen ? <X size={20} /> : <MessageCircle size={20} />}
        </button>
      </div>
    </div>
  );
}
