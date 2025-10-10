import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Send, Mic, Paperclip } from "lucide-react";
import { useState, useRef, useEffect } from "react";

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
}

export default function ChatInput({ onSend, disabled }: ChatInputProps) {
  const [message, setMessage] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSend = () => {
    if (message.trim() && !disabled) {
      onSend(message);
      setMessage("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 192)}px`;
    }
  }, [message]);

  return (
    <div className="border-t border-border bg-card p-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-end gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="shrink-0"
            data-testid="button-attach"
            onClick={() => console.log("Attach file triggered")}
          >
            <Paperclip className="h-5 w-5" />
          </Button>
          <div className="flex-1 relative">
            <Textarea
              ref={textareaRef}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type your message..."
              className="min-h-[60px] max-h-48 resize-none pr-12"
              disabled={disabled}
              data-testid="input-message"
            />
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-2 bottom-2 h-8 w-8"
              data-testid="button-voice"
              onClick={() => console.log("Voice input triggered")}
            >
              <Mic className="h-4 w-4" />
            </Button>
          </div>
          <Button
            size="icon"
            disabled={!message.trim() || disabled}
            onClick={handleSend}
            data-testid="button-send"
          >
            <Send className="h-5 w-5" />
          </Button>
        </div>
        <div className="flex gap-2 mt-3 flex-wrap">
          <Button
            variant="secondary"
            size="sm"
            className="h-8 text-xs"
            onClick={() => setMessage("Explain quantum computing")}
            data-testid="chip-suggestion-1"
          >
            Explain quantum computing
          </Button>
          <Button
            variant="secondary"
            size="sm"
            className="h-8 text-xs"
            onClick={() => setMessage("Write a Python function")}
            data-testid="chip-suggestion-2"
          >
            Write a Python function
          </Button>
          <Button
            variant="secondary"
            size="sm"
            className="h-8 text-xs"
            onClick={() => setMessage("Summarize this article")}
            data-testid="chip-suggestion-3"
          >
            Summarize this article
          </Button>
        </div>
      </div>
    </div>
  );
}
