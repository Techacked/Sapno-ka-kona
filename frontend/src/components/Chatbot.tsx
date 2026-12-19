import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { apiRequest } from "@/lib/api";

const suggestedQueries = [
  "Show me your portfolio",
  "Get a price estimate",
  "Book a consultation",
];

interface ChatMessage {
  role: "bot" | "user";
  content: string;
  action?: { label: string; section: string } | null;
}

export const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "bot",
      content: "Hi 👋 I'm your virtual design assistant. How can I help you today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async (textOverride?: string) => {
    const content = (textOverride ?? input).trim();
    if (!content || loading) return;

    setMessages((prev) => [...prev, { role: "user", content }]);
    setInput("");
    setLoading(true);

    try {
      const res = await apiRequest<{
        success: boolean;
        reply: string;
        action?: { label: string; section: string } | null;
      }>("/chat", {
        method: "POST",
        body: JSON.stringify({ message: content }),
      });

      setMessages((prev) => [
        ...prev,
        { role: "bot", content: res.reply, action: res.action },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          content:
            "Thank you for your message! You can explore our portfolio, calculator, or book a consultation directly from the navigation menu.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleAction = (section: string) => {
    const el = document.getElementById(section);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  return (
    <>
      {/* Chat Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        onClick={() => setIsOpen(true)}
        aria-label="Open Design Assistant"
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-primary shadow-elegant flex items-center justify-center hover:shadow-hover transition-smooth"
      >
        <MessageCircle className="w-6 h-6 text-foreground" />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-6 z-50 w-96 max-w-[calc(100vw-3rem)]"
          >
            <Card className="bg-card shadow-elegant overflow-hidden border border-primary/20">
              {/* Header */}
              <div className="bg-gradient-primary p-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MessageCircle className="w-5 h-5" />
                  <span className="font-semibold">Design Assistant</span>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="hover:bg-background/20 p-1 rounded transition-smooth"
                  aria-label="Close chat"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Messages */}
              <div className="h-96 overflow-y-auto p-4 space-y-4 bg-background">
                {messages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[85%] p-3 rounded-2xl text-sm ${
                        msg.role === "user"
                          ? "bg-primary text-foreground"
                          : "bg-card text-foreground border border-primary/20"
                      }`}
                    >
                      <p>{msg.content}</p>
                      {msg.action && (
                        <button
                          onClick={() => handleAction(msg.action!.section)}
                          className="mt-2 text-xs font-semibold underline text-foreground/80 hover:text-foreground"
                        >
                          {msg.action.label} →
                        </button>
                      )}
                    </div>
                  </div>
                ))}

                {loading && (
                  <div className="flex justify-start">
                    <div className="p-3 rounded-2xl bg-card border border-primary/20">
                      <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />
                    </div>
                  </div>
                )}

                {messages.length === 1 && (
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">Suggested queries:</p>
                    {suggestedQueries.map((query, idx) => (
                      <button
                        key={idx}
                        onClick={() => sendMessage(query)}
                        className="block w-full text-left p-2 rounded-lg bg-secondary/20 hover:bg-secondary/30 transition-smooth text-sm"
                      >
                        {query}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Input */}
              <div className="p-4 border-t border-primary/20 bg-card">
                <div className="flex gap-2">
                  <Input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                    placeholder="Type your message..."
                    className="bg-background border-primary/20"
                  />
                  <Button
                    onClick={() => sendMessage()}
                    disabled={loading}
                    className="bg-primary hover:bg-primary/90 text-foreground"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
