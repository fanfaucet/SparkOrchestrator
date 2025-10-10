import ChatInput from "../ChatInput";

export default function ChatInputExample() {
  return (
    <div className="bg-background min-h-[300px] flex items-end">
      <ChatInput onSend={(msg) => console.log("Message sent:", msg)} />
    </div>
  );
}
