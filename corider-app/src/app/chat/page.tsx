"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Send, MoreVertical } from "lucide-react";

interface Message {
  id: string;
  user: string;
  text: string;
  time: string;
  isSelf: boolean;
}

const DEMO_MESSAGES: Message[] = [
  { id: "1", user: "Rahul", text: "Everyone reach the fuel stop in 5 mins.", time: "10:30 AM", isSelf: false },
  { id: "2", user: "Sneha", text: "On my way 🚀", time: "10:31 AM", isSelf: false },
  { id: "3", user: "Arjun", text: "Traffic ahead, take left route.", time: "10:32 AM", isSelf: false },
  { id: "4", user: "You", text: "Thanks for the update! 👍", time: "10:32 AM", isSelf: true },
];

export default function GroupChatPage() {
  const [messages, setMessages] = useState(DEMO_MESSAGES);
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  function sendMessage(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim()) return;
    setMessages((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        user: "You",
        text: input,
        time: new Date().toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", hour12: true }),
        isSelf: true,
      },
    ]);
    setInput("");
  }

  return (
    <div className="flex flex-col h-[100dvh] bg-background">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-3 bg-primary text-white shadow-md shrink-0">
        <div className="flex items-center gap-3">
          <Link href="/dashboard" className="p-1 active:scale-95 transition-transform">
            <ArrowLeft size={22} />
          </Link>
          <div>
            <h1 className="font-semibold">Weekend Ride</h1>
            <p className="text-xs text-white/70">5 Members</p>
          </div>
        </div>
        <button className="p-1"><MoreVertical size={20} /></button>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.isSelf ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[75%] px-4 py-2.5 rounded-2xl ${
              msg.isSelf
                ? "bg-primary-container text-on-primary-container rounded-br-sm"
                : "bg-white border border-outline-variant text-on-surface rounded-bl-sm"
            }`}>
              {!msg.isSelf && (
                <p className="text-xs font-semibold text-secondary mb-0.5">{msg.user}</p>
              )}
              <p className="text-sm">{msg.text}</p>
              <p className={`text-[10px] mt-1 text-right ${msg.isSelf ? "text-on-primary-container/60" : "text-on-surface-variant"}`}>
                {msg.time}
              </p>
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <form onSubmit={sendMessage} className="px-4 py-3 bg-surface border-t border-outline-variant flex items-center gap-2 safe-bottom shrink-0">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 h-11 px-4 rounded-full bg-surface-container border border-outline-variant text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
        />
        <button type="submit" className="w-11 h-11 bg-primary text-on-primary rounded-full flex items-center justify-center active:scale-90 transition-transform shrink-0">
          <Send size={18} />
        </button>
      </form>
    </div>
  );
}
