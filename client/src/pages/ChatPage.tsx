import { useState, useEffect, useRef } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { PanelLeftClose, PanelLeft } from "lucide-react";
import ChatMessage from "@/components/ChatMessage";
import ChatInput from "@/components/ChatInput";
import ConversationSidebar from "@/components/ConversationSidebar";
import ModelSelector from "@/components/ModelSelector";
import ThemeToggle from "@/components/ThemeToggle";
import TypingIndicator from "@/components/TypingIndicator";
import { queryClient, apiRequest } from "@/lib/queryClient";
import type { Conversation, Message } from "@shared/schema";

export default function ChatPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isTyping, setIsTyping] = useState(false);
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const { data: conversations = [], isLoading: loadingConversations } = useQuery<Conversation[]>({
    queryKey: ["/api/conversations"],
  });

  const { data: messages = [], isLoading: loadingMessages } = useQuery<Message[]>({
    queryKey: ["/api/conversations", activeConversationId, "messages"],
    enabled: !!activeConversationId,
  });

  const createConversationAndSendMessage = useMutation({
    mutationFn: async ({ title, message }: { title: string; message: string }) => {
      const res = await apiRequest("POST", "/api/conversations", { title });
      const newConversation = await res.json();
      const msgRes = await apiRequest("POST", `/api/conversations/${newConversation.id}/messages`, {
        role: "user",
        content: message,
      });
      return { conversation: newConversation, messageData: await msgRes.json() };
    },
    onMutate: () => {
      setIsTyping(true);
    },
    onSuccess: ({ conversation }) => {
      queryClient.invalidateQueries({ queryKey: ["/api/conversations"] });
      setActiveConversationId(conversation.id);
      queryClient.invalidateQueries({ queryKey: ["/api/conversations", conversation.id, "messages"] });
      setIsTyping(false);
    },
    onError: () => {
      setIsTyping(false);
    },
  });

  const createConversation = useMutation({
    mutationFn: async (title: string) => {
      const res = await apiRequest("POST", "/api/conversations", { title });
      return res.json();
    },
    onSuccess: (newConversation: Conversation) => {
      queryClient.invalidateQueries({ queryKey: ["/api/conversations"] });
      setActiveConversationId(newConversation.id);
    },
  });

  const deleteConversation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/conversations/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/conversations"] });
      if (conversations.length > 1) {
        const remaining = conversations.filter(c => c.id !== activeConversationId);
        if (remaining.length > 0) {
          setActiveConversationId(remaining[0].id);
        }
      } else {
        setActiveConversationId(null);
      }
    },
  });

  const sendMessage = useMutation({
    mutationFn: async (content: string) => {
      if (!activeConversationId) return;
      const res = await apiRequest("POST", `/api/conversations/${activeConversationId}/messages`, {
        role: "user",
        content,
      });
      return res.json();
    },
    onMutate: () => {
      setIsTyping(true);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/conversations", activeConversationId, "messages"] });
      queryClient.invalidateQueries({ queryKey: ["/api/conversations"] });
      setIsTyping(false);
    },
    onError: () => {
      setIsTyping(false);
    },
  });

  useEffect(() => {
    if (conversations.length > 0 && !activeConversationId) {
      setActiveConversationId(conversations[0].id);
    }
  }, [conversations, activeConversationId]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleNewConversation = async () => {
    createConversation.mutate("New Conversation");
  };

  const handleSend = (content: string) => {
    if (!activeConversationId) {
      createConversationAndSendMessage.mutate({ title: content.slice(0, 50), message: content });
      return;
    }
    sendMessage.mutate(content);
  };

  const formatTimestamp = (date: Date | string) => {
    const d = new Date(date);
    return d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  };

  const formatRelativeTime = (date: Date | string) => {
    const d = new Date(date);
    const now = new Date();
    const diffMs = now.getTime() - d.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins} min ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? "s" : ""} ago`;
    if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? "s" : ""} ago`;
    return d.toLocaleDateString();
  };

  const sidebarConversations = conversations.map((conv) => ({
    id: conv.id,
    title: conv.title,
    timestamp: formatRelativeTime(conv.updatedAt),
  }));

  return (
    <div className="flex h-screen bg-background">
      {sidebarOpen && (
        <div className="w-80 shrink-0">
          <ConversationSidebar
            conversations={sidebarConversations}
            activeId={activeConversationId || undefined}
            onSelect={setActiveConversationId}
            onNew={handleNewConversation}
            onDelete={(id) => deleteConversation.mutate(id)}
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
          <div className="max-w-4xl mx-auto p-6" ref={scrollRef}>
            {!activeConversationId && !loadingConversations && (
              <div className="flex flex-col items-center justify-center h-[60vh] text-center">
                <h1 className="text-3xl font-bold mb-4">Welcome to annabanAI</h1>
                <p className="text-muted-foreground mb-6">
                  Start a new conversation or select one from the sidebar
                </p>
                <Button onClick={handleNewConversation} data-testid="button-start-chat">
                  Start a new conversation
                </Button>
              </div>
            )}
            {activeConversationId && messages.length === 0 && !loadingMessages && (
              <div className="flex flex-col items-center justify-center h-[60vh] text-center">
                <h1 className="text-2xl font-semibold mb-2">How can I help you today?</h1>
                <p className="text-muted-foreground">
                  Ask me anything or use the suggestions below
                </p>
              </div>
            )}
            {messages.map((message) => (
              <ChatMessage
                key={message.id}
                role={message.role}
                content={message.content}
                timestamp={formatTimestamp(message.createdAt)}
              />
            ))}
            {isTyping && <TypingIndicator />}
          </div>
        </ScrollArea>
        <ChatInput onSend={handleSend} disabled={isTyping || sendMessage.isPending} />
      </div>
    </div>
  );
}
