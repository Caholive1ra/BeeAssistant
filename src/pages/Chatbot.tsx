import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { Send, Loader2, Paperclip } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import logoBee from "@/assets/logo-bee.png";
import { useAuth } from "@/context/AuthContext";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

const mockResponses = [
  "Hi! I’m the company’s onboarding assistant. How can I help you today?",
  "Based on the company documents, here is what I found...",
  "Great question! Let me check our knowledge base.",
  "According to company policies, you can...",
  "For more information about benefits, visit the HR section on the internal portal.",
];

export default function Chatbot() {
  const { user } = useAuth();
  const userInitial = (user?.email?.charAt(0) ?? "U").toUpperCase();
  const userAvatar = user?.profile_image_url ?? null;

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content:
        "Hello! Welcome to the onboarding assistant. I’m here to help with any questions about the company, processes, benefits, and more. How can I support you today?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    // Simulate API call
    setTimeout(() => {
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content:
          mockResponses[Math.floor(Math.random() * mockResponses.length)],
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      toast.success(`File "${file.name}" attached successfully!`);
    }
  };

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Top Bar with Avatar */}
      <div className="flex justify-end items-center px-6 py-4 border-b border-border">
        <Link to="/profile" aria-label="Abrir perfil" className="focus-visible:outline-none">
          {userAvatar ? (
            <img
              src={userAvatar}
              alt="Foto do perfil"
              className="w-10 h-10 rounded-full object-cover shadow-sm hover:ring-2 hover:ring-primary transition"
            />
          ) : (
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm hover:ring-2 hover:ring-primary transition">
              <span className="text-brand-purple text-sm font-bold">{userInitial}</span>
            </div>
          )}
        </Link>
      </div>

      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-full px-6 py-6">
          <div className="max-w-5xl mx-auto space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={cn(
                  "flex gap-3 animate-fade-in",
                  message.role === "user" ? "justify-end" : "justify-start"
                )}
              >
                {message.role === "assistant" && (
                  <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center flex-shrink-0">
                    <img
                      src={logoBee}
                      alt="Bee Assistant logo"
                      className="w-5 h-5 object-contain"
                    />
                  </div>
                )}
                <div
                  className={cn(
                    "max-w-[70%] rounded-2xl px-4 py-3 shadow-md",
                    message.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-card text-card-foreground border border-border"
                  )}
                >
                  <p className="text-sm leading-relaxed">{message.content}</p>
                  <p
                    className={cn(
                      "text-xs mt-1",
                      message.role === "user"
                        ? "text-primary-foreground/70"
                        : "text-muted-foreground"
                    )}
                  >
                    {message.timestamp.toLocaleTimeString("en-US", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
                {message.role === "user" && (
                  <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center flex-shrink-0 overflow-hidden">
                    {userAvatar ? (
                      <img src={userAvatar} alt="Seu avatar" className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-brand-purple text-xs font-bold">{userInitial}</span>
                    )}
                  </div>
                )}
              </div>
            ))}
            {isTyping && (
              <div className="flex gap-3 animate-fade-in">
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center flex-shrink-0">
                  <img
                    src={logoBee}
                    alt="Bee Assistant logo"
                    className="w-5 h-5 object-contain"
                  />
                </div>
                <div className="bg-card text-card-foreground border border-border rounded-2xl px-4 py-3 shadow-md">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse delay-75"></div>
                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse delay-150"></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={scrollRef} />
          </div>
        </ScrollArea>
      </div>

      {/* Input Area */}
      <div className="px-6 pb-6">
        <div className="max-w-5xl mx-auto">
          <div className="bg-card border-4 border-primary rounded-[18px] h-input-height flex items-center px-4 gap-3 shadow-xl">
            <input
              ref={fileInputRef}
              type="file"
              className="hidden"
              onChange={handleFileUpload}
              accept=".pdf,.doc,.docx,.txt"
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="text-foreground hover:text-primary transition-colors flex-shrink-0"
              aria-label="Attach file"
            >
              <Paperclip className="w-5 h-5" />
            </button>
            
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSend()}
              placeholder="Type a message for Bee Assistant..."
              className="flex-1 bg-transparent border-none outline-none text-foreground text-base placeholder:text-muted-foreground"
              disabled={isTyping}
            />
            
            <button
              onClick={handleSend}
              disabled={!input.trim() || isTyping}
              className="text-foreground hover:text-primary transition-colors disabled:opacity-50 flex-shrink-0"
              aria-label="Send message"
            >
              {isTyping ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Send className="w-5 h-5" />
              )}
            </button>
          </div>
          <p className="text-xs text-muted-foreground mt-3 text-center">
            Powered by IBM watsonx Assistant + Discovery (RAG)
          </p>
        </div>
      </div>
    </div>
  );
}
