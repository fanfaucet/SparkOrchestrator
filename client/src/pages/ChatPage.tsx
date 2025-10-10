import { useState } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Menu, PanelLeftClose, PanelLeft } from "lucide-react";
import ChatMessage from "@/components/ChatMessage";
import ChatInput from "@/components/ChatInput";
import ConversationSidebar from "@/components/ConversationSidebar";
import ModelSelector from "@/components/ModelSelector";
import ThemeToggle from "@/components/ThemeToggle";
import TypingIndicator from "@/components/TypingIndicator";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export default function ChatPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Hello! I'm annabanAI, your intelligent AI assistant. How can I help you today?",
      timestamp: "2:30 PM",
    },
  ]);
  const [conversations] = useState([
    { id: "1", title: "AI Ethics Discussion", timestamp: "2 hours ago" },
    { id: "2", title: "Python Best Practices", timestamp: "Yesterday" },
    { id: "3", title: "Machine Learning Basics", timestamp: "2 days ago" },
  ]);
  const [activeConversation, setActiveConversation] = useState("1");

  const handleSend = (content: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content,
      timestamp: new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }),
    };
    
    setMessages((prev) => [...prev, userMessage]);
    setIsTyping(true);
    
    setTimeout(() => {
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "I understand your question. This is a simulated response to demonstrate the chat interface. In a real implementation, this would be powered by an actual AI model.",
        timestamp: new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, aiMessage]);
      setIsTyping(false);
    }, 2000);
  };

  return (
    <div className="flex h-screen bg-background">
      {sidebarOpen && (
        <div className="w-80 shrink-0">
          <ConversationSidebar
            conversations={conversations}
            activeId={activeConversation}
            onSelect={(id) => {
              setActiveConversation(id);
              console.log("Conversation selected:", id);
            }}
            onNew={() => {
              setMessages([{
                id: Date.now().toString(),
                role: "assistant",
                content: "Hello! I'm annabanAI, your intelligent AI assistant. How can I help you today?",
                timestamp: new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }),
              }]);
              console.log("New conversation created");
            }}
            onDelete={(id) => console.log("Delete conversation:", id)}
          />
        </div>
      )}
      <div className="flex-1 flex flex-col">
        <header className="flex items-center justify-between p-4 border-b border-border bg-card">
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              data-testid="button-toggle-sidebar"
            >
              {sidebarOpen ? <PanelLeftClose className="h-5 w-5" /> : <PanelLeft className="h-5 w-5" />}
            </Button>
            <ModelSelector />
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
          </div>
        </header>
        <ScrollArea className="flex-1">
          <div className="max-w-4xl mx-auto p-6">
            {messages.map((message) => (
              <ChatMessage
                key={message.id}
                role={message.role}
                content={message.content}
                timestamp={message.timestamp}
              />
            ))}
            {isTyping && <TypingIndicator />}
          </div>
        </ScrollArea>
        <ChatInput onSend={handleSend} disabled={isTyping} />
      </div>
    </div>
  );
}
