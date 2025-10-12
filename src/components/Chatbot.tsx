import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";

const suggestedQueries = [
  "Show me your portfolio",
  "Get a price estimate",
  "Book a consultation"
];

export const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: "bot", content: "Hi 👋 I'm your virtual design assistant. How can I help you today?" }
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;

    setMessages([...messages, { role: "user", content: input }]);
    
    setTimeout(() => {
      setMessages(prev => [...prev, {
        role: "bot",
        content: "Thank you for your message! For full AI assistance, please connect Lovable AI. I can help you navigate the website - try clicking on the sections above!"
      }]);
    }, 1000);

    setInput("");
  };

  return (
    <>
      {/* Chat Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        onClick={() => setIsOpen(true)}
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
                      className={`max-w-[80%] p-3 rounded-2xl ${
                        msg.role === "user"
                          ? "bg-primary text-foreground"
                          : "bg-card text-foreground border border-primary/20"
                      }`}
                    >
                      {msg.content}
                    </div>
                  </div>
                ))}

                {messages.length === 1 && (
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">Suggested queries:</p>
                    {suggestedQueries.map((query, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          setInput(query);
                          handleSend();
                        }}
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
                    onKeyPress={(e) => e.key === "Enter" && handleSend()}
                    placeholder="Type your message..."
                    className="bg-background border-primary/20"
                  />
                  <Button
                    onClick={handleSend}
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
