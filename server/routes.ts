import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertConversationSchema, insertMessageSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/conversations", async (req, res) => {
    const conversations = await storage.getConversations();
    res.json(conversations);
  });

  app.get("/api/conversations/:id", async (req, res) => {
    const conversation = await storage.getConversation(req.params.id);
    if (!conversation) {
      return res.status(404).json({ error: "Conversation not found" });
    }
    res.json(conversation);
  });

  app.post("/api/conversations", async (req, res) => {
    const result = insertConversationSchema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({ error: result.error.message });
    }
    const conversation = await storage.createConversation(result.data);
    res.status(201).json(conversation);
  });

  app.patch("/api/conversations/:id", async (req, res) => {
    const { title } = req.body;
    if (!title || typeof title !== "string") {
      return res.status(400).json({ error: "Title is required" });
    }
    const conversation = await storage.updateConversation(req.params.id, title);
    if (!conversation) {
      return res.status(404).json({ error: "Conversation not found" });
    }
    res.json(conversation);
  });

  app.delete("/api/conversations/:id", async (req, res) => {
    const deleted = await storage.deleteConversation(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Conversation not found" });
    }
    res.status(204).send();
  });

  app.get("/api/conversations/:id/messages", async (req, res) => {
    const messages = await storage.getMessages(req.params.id);
    res.json(messages);
  });

  app.post("/api/conversations/:id/messages", async (req, res) => {
    const conversation = await storage.getConversation(req.params.id);
    if (!conversation) {
      return res.status(404).json({ error: "Conversation not found" });
    }
    
    const result = insertMessageSchema.safeParse({
      ...req.body,
      conversationId: req.params.id,
    });
    if (!result.success) {
      return res.status(400).json({ error: result.error.message });
    }
    
    const userMessage = await storage.createMessage(result.data);
    
    if (result.data.role === "user") {
      const aiResponses = [
        "I understand your question. Let me think about this carefully and provide a thoughtful response.",
        "That's an interesting point! Here's my perspective on this topic.",
        "Great question! I'd be happy to help you explore this further.",
        "Let me break this down for you step by step.",
        "I appreciate you sharing that with me. Here's what I think.",
      ];
      const randomResponse = aiResponses[Math.floor(Math.random() * aiResponses.length)];
      
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const aiMessage = await storage.createMessage({
        conversationId: req.params.id,
        role: "assistant",
        content: randomResponse,
      });
      
      return res.status(201).json({ userMessage, aiMessage });
    }
    
    res.status(201).json({ userMessage });
  });

  const httpServer = createServer(app);

  return httpServer;
}
