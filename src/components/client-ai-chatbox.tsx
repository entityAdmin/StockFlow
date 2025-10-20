
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Bot, MessageSquare, Send, X, Mic, CornerDownLeft } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { clientAssistant } from "@/ai/flows/client-assistant";
import { ScrollArea } from "./ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

type Message = {
  role: "user" | "bot";
  text: string;
};

export function ClientAiChatbox() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = { role: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const response = await clientAssistant({ query: input });
      const botMessage: Message = { role: "bot", text: response.reply };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error("AI assistant error:", error);
      const errorMessage: Message = {
        role: "bot",
        text: "Sorry, I encountered an error. Please try again.",
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  }


  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed bottom-24 right-8 z-50"
          >
            <Card className="w-[400px] h-[600px] shadow-2xl bg-card/80 backdrop-blur-xl flex flex-col">
              <CardHeader className="flex flex-row items-center justify-between">
                <div className="flex items-center gap-3">
                  <Bot className="w-6 h-6 text-accent" />
                  <CardTitle className="font-headline">AI Business Assistant</CardTitle>
                </div>
                <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
                  <X className="h-4 w-4" />
                </Button>
              </CardHeader>
              <CardContent className="flex-1 overflow-hidden">
                <ScrollArea className="h-full pr-4">
                  <div className="space-y-6">
                    {messages.map((msg, index) => (
                      <div key={index} className={`flex items-start gap-3 ${msg.role === 'user' ? 'justify-end' : ''}`}>
                         {msg.role === 'bot' && (
                            <Avatar className="w-8 h-8 border">
                                <AvatarFallback><Bot size={18}/></AvatarFallback>
                            </Avatar>
                         )}
                        <div className={`rounded-lg px-4 py-2 max-w-[80%] ${msg.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                          <p className="text-sm">{msg.text}</p>
                        </div>
                        {msg.role === 'user' && (
                            <Avatar className="w-8 h-8 border">
                                <AvatarFallback>U</AvatarFallback>
                            </Avatar>
                         )}
                      </div>
                    ))}
                    {loading && (
                       <div className="flex items-start gap-3">
                          <Avatar className="w-8 h-8 border">
                                <AvatarFallback><Bot size={18}/></AvatarFallback>
                            </Avatar>
                          <div className="rounded-lg px-4 py-2 bg-muted">
                            <div className="flex items-center gap-2">
                               <div className="w-2 h-2 bg-foreground rounded-full animate-pulse delay-0"></div>
                               <div className="w-2 h-2 bg-foreground rounded-full animate-pulse delay-150"></div>
                               <div className="w-2 h-2 bg-foreground rounded-full animate-pulse delay-300"></div>
                            </div>
                          </div>
                      </div>
                    )}
                  </div>
                </ScrollArea>
              </CardContent>
              <CardFooter>
                 <div className="relative w-full">
                    <Input 
                        placeholder="Ask about inventory, sales, etc..." 
                        className="pr-20" 
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={handleKeyPress}
                    />
                    <div className="absolute right-1 top-1/2 -translate-y-1/2 flex items-center">
                        <Button variant="ghost" size="icon">
                            <Mic className="h-4 w-4" />
                        </Button>
                         <Button variant="ghost" size="icon" onClick={handleSend} disabled={loading}>
                            <Send className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
              </CardFooter>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      <Button
        className="fixed bottom-8 right-8 rounded-full h-14 w-14 shadow-lg z-50 bg-primary hover:bg-primary/90"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle AI Chat"
      >
        <AnimatePresence>
            {isOpen ? (
                 <motion.div key="close" initial={{ scale: 0, rotate: 90 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0, rotate: 90 }}>
                    <X className="h-6 w-6" />
                </motion.div>
            ) : (
                <motion.div key="open" initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0, rotate: -90 }}>
                    <Bot className="h-6 w-6" />
                </motion.div>
            )}
        </AnimatePresence>
      </Button>
    </>
  );
}
