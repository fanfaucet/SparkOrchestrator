import ConversationSidebar from "../ConversationSidebar";
import { useState } from "react";

export default function ConversationSidebarExample() {
  const [activeId, setActiveId] = useState("1");
  const [conversations] = useState([
    { id: "1", title: "AI Ethics Discussion", timestamp: "2 hours ago" },
    { id: "2", title: "Python Best Practices", timestamp: "Yesterday" },
    { id: "3", title: "Machine Learning Basics", timestamp: "2 days ago" },
    { id: "4", title: "Code Review Tips", timestamp: "1 week ago" },
  ]);

  return (
    <div className="h-[600px]">
      <ConversationSidebar
        conversations={conversations}
        activeId={activeId}
        onSelect={(id) => {
          setActiveId(id);
          console.log("Selected:", id);
        }}
        onNew={() => console.log("New conversation")}
        onDelete={(id) => console.log("Delete:", id)}
      />
    </div>
  );
}
