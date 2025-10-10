import ChatMessage from "../ChatMessage";

export default function ChatMessageExample() {
  return (
    <div className="space-y-4 p-4 bg-background">
      <ChatMessage
        role="user"
        content="What are the key features of modern AI assistants?"
        timestamp="2:34 PM"
      />
      <ChatMessage
        role="assistant"
        content="Modern AI assistants have several key features:

1. Natural language understanding for conversational interactions
2. Context awareness to maintain conversation flow
3. Multi-modal capabilities (text, image, code)
4. Adaptive learning from user preferences
5. Integration with external tools and APIs"
        timestamp="2:34 PM"
      />
    </div>
  );
}
