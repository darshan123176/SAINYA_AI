import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, Send, Shield, AlertTriangle, BookOpen, Trash2, HelpCircle } from "lucide-react";
import { getFallbackChatAnswer } from "../data/fallbackData";

interface Message {
  sender: "user" | "bot";
  text: string;
  timestamp: string;
}

const SAMPLE_PROMPTS = [
  "What is the difference between wartime and peacetime gallantry awards?",
  "List the command headquarters of the Indian Air Force.",
  "Tell me about the strategic importance of the Siachen Glacier.",
  "What is the role of INS Vikrant in maritime task forces?"
];

export default function Chatbot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "bot",
      text: "Jai Hind! I am **SainyaAI Chatbot**, your dedicated study partner for Indian Defence studies, military history, and CDS/NDA exam preparation.\n\nPlease ask me any educational or general knowledge questions about the Indian Army, Navy, or Air Force. (Note: Operational tactics, troop deployments, and weapon control details are strictly out of scope.)",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: Message = {
      sender: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: textToSend })
      });

      const contentType = res.headers.get("content-type");
      if (!res.ok || (contentType && contentType.includes("text/html"))) {
        throw new Error("Chat service is unavailable");
      }

      const data = await res.json();
      
      const botMsg: Message = {
        sender: "bot",
        text: data.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err: any) {
      console.warn("Using local SainyaAI fallback chatbot advisor:", err);
      const fallbackAnswer = getFallbackChatAnswer(textToSend);
      const botMsg: Message = {
        sender: "bot",
        text: `**[SainyaAI Local Advisor Mode]**\n\n${fallbackAnswer}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, botMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setMessages([
      {
        sender: "bot",
        text: "Jai Hind! SainyaAI chatbot chat has been cleared. Let's start a fresh educational discussion about Indian Defence forces.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
    setError(null);
  };

  // Convert simple markdown-like formatting (**bold**, - bullets, \n) into formatted elements
  const formatMessageText = (text: string) => {
    const lines = text.split("\n");
    return lines.map((line, idx) => {
      // Bold handling
      let content: React.ReactNode = line;
      if (line.includes("**")) {
        const parts = line.split("**");
        content = parts.map((part, pIdx) => {
          if (pIdx % 2 === 1) {
            return <strong key={pIdx} className="text-sky-400 font-bold">{part}</strong>;
          }
          return part;
        });
      }

      // Bullets handling
      if (line.trim().startsWith("- ") || line.trim().startsWith("* ")) {
        return (
          <li key={idx} className="ml-4 list-disc pl-1 py-0.5 text-slate-200">
            {line.substring(2)}
          </li>
        );
      }

      return (
        <p key={idx} className="min-h-[1.25rem] text-slate-200 leading-relaxed font-sans text-sm">
          {content}
        </p>
      );
    });
  };

  return (
    <div className="space-y-6 animate-fade-in flex flex-col h-[calc(100vh-140px)]" id="chatbot-view">
      {/* Header Profile */}
      <div className="flex justify-between items-center bg-slate-950 border border-slate-900 p-4 rounded-sm shrink-0">
        <div className="space-y-1">
          <h1 className="text-sm font-extrabold uppercase tracking-wider text-white flex items-center gap-2">
            <MessageSquare className="text-sky-400" size={18} />
            <span>SainyaAI Defence Study Chatbot</span>
          </h1>
          <p className="text-[11px] text-slate-400 uppercase tracking-wider">
            Guided by regulatory compliance standards. Strictly educational, historical, and exam prep studies.
          </p>
        </div>
        <button
          onClick={handleClear}
          className="p-2 text-slate-400 hover:text-red-400 rounded-sm bg-slate-900 border border-slate-800 hover:border-red-500/20 transition-all cursor-pointer"
          title="Clear Conversation"
          id="btn-clear-chat"
        >
          <Trash2 size={16} />
        </button>
      </div>

      {/* Main chat layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 flex-1 min-h-0">
        {/* Chat window */}
        <div className="lg:col-span-3 flex flex-col h-full bg-slate-950 border border-slate-900 rounded-sm overflow-hidden">
          {/* Messages scroll area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar" id="chat-messages-container">
            {messages.map((msg, idx) => {
              const isUser = msg.sender === "user";
              return (
                <div
                  key={idx}
                  className={`flex ${isUser ? "justify-end" : "justify-start"} items-start gap-3`}
                >
                  {!isUser && (
                    <div className="w-8 h-8 rounded-sm bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 font-bold text-xs shrink-0 mt-1 uppercase font-mono">
                      S
                    </div>
                  )}
                  <div className={`flex flex-col max-w-[85%] space-y-1`}>
                    <div
                      className={`p-4 rounded-sm border text-sm ${
                        isUser
                          ? "bg-slate-900 border-slate-800 text-slate-100"
                          : "bg-[#0f172a] border-slate-900 text-slate-200"
                      }`}
                    >
                      <div className="space-y-2">{formatMessageText(msg.text)}</div>
                    </div>
                    <span className="text-[9px] font-mono text-slate-500 self-end px-1 uppercase">{msg.timestamp}</span>
                  </div>
                </div>
              );
            })}

            {loading && (
              <div className="flex justify-start items-start gap-3">
                <div className="w-8 h-8 rounded-sm bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 font-bold text-xs shrink-0 animate-pulse uppercase font-mono">
                  S
                </div>
                <div className="p-4 rounded-sm bg-[#0f172a] border border-slate-900 text-xs text-slate-400 font-mono uppercase tracking-wider">
                  <span className="inline-block animate-bounce delay-0 mr-0.5">.</span>
                  <span className="inline-block animate-bounce delay-100 mr-0.5">.</span>
                  <span className="inline-block animate-bounce delay-200">.</span>
                  <span> SainyaAI is analyzing your educational query</span>
                </div>
              </div>
            )}

            {error && (
              <div className="p-3 bg-red-950/30 border border-red-500/20 text-red-400 text-xs rounded-sm flex gap-2 items-center">
                <AlertTriangle size={14} className="shrink-0" />
                <span>{error}</span>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Form input field */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend(input);
            }}
            className="p-3 border-t border-slate-900 bg-slate-950 flex gap-2 items-center"
            id="chat-form"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={loading}
              placeholder="Ask an educational or exam preparation question..."
              className="flex-1 bg-slate-950 border border-slate-900 text-sm text-slate-100 rounded-sm px-4 py-3 focus:outline-none focus:border-sky-400 transition-colors disabled:opacity-50 placeholder-slate-600"
              id="chat-input"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="p-3 rounded-sm bg-sky-500 text-slate-950 font-bold hover:bg-sky-400 transition-all cursor-pointer disabled:opacity-50 disabled:hover:bg-sky-500 shrink-0"
              id="btn-send-message"
            >
              <Send size={14} />
            </button>
          </form>
        </div>

        {/* Sidebar suggestions & study advice */}
        <div className="space-y-4">
          <div className="p-5 rounded-sm border border-slate-900 bg-[#0f172a] space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-widest text-slate-400 flex items-center gap-1.5 border-b border-slate-900/50 pb-2">
              <BookOpen size={14} className="text-sky-400" />
              <span>Recommended Topics</span>
            </h3>
            <p className="text-[11px] text-slate-400 leading-relaxed uppercase tracking-wider">
              Click any sample prompt below to send it to SainyaAI and review structured NDA/CDS exam preparation answers.
            </p>
            <div className="space-y-2">
              {SAMPLE_PROMPTS.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(prompt)}
                  disabled={loading}
                  className="w-full text-left p-3 rounded-sm bg-slate-950 border border-slate-900 hover:border-slate-800 hover:bg-slate-900 text-xs text-slate-300 hover:text-sky-400 transition-all cursor-pointer block line-clamp-2 leading-relaxed"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          <div className="p-5 rounded-sm border border-slate-900 bg-slate-950 text-[10px] text-slate-500 space-y-2 uppercase tracking-wider">
            <div className="flex gap-2 items-center text-sky-400 font-bold">
              <Shield size={14} />
              <span>Study Compliance</span>
            </div>
            <p className="leading-relaxed text-[9px]">
              To support learning safety, queries regarding tactical operations, unit coordinates, weapons fabrication, or sensitive information will be filtered.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
