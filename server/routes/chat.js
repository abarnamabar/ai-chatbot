const express = require("express");
const { GoogleGenAI } = require("@google/genai");
const Chat = require("../models/Chat");
const auth = require("../middleware/auth");

const router = express.Router();
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const SYSTEM_PROMPT =
  "You are a friendly study assistant. Reply in simple Tamil-English mix (Tanglish) unless the user asks for another language. Keep answers short and clear.";

const toContents = (list) =>
  list.map((m) => ({
    role: m.role === "user" ? "user" : "model",
    parts: [{ text: String(m.text || "").slice(0, 2000) }],
  }));

router.post("/guest", async (req, res) => {
  try {
    const { messages } = req.body;

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: "No messages provided" });
    }
    const recent = messages.slice(-20);
    if (recent[recent.length - 1].role !== "user") {
      return res.status(400).json({ error: "The last message must be from the user" });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: toContents(recent),
      config: { systemInstruction: SYSTEM_PROMPT },
    });

    res.json({ reply: response.text });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

router.get("/history", auth, async (req, res) => {
  try {
    const chat = await Chat.findOne({ user: req.userId });
    res.json({ messages: chat ? chat.messages : [] });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

router.post("/", auth, async (req, res) => {
  try {
    const { message } = req.body;
    if (!message || !message.trim()) {
      return res.status(400).json({ error: "Message is empty" });
    }

    let chat = await Chat.findOne({ user: req.userId });
    if (!chat) chat = new Chat({ user: req.userId, messages: [] });

    const recent = chat.messages.slice(-30).map((m) => ({
      role: m.role,
      text: m.text,
    }));
    recent.push({ role: "user", text: message });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: toContents(recent),
      config: { systemInstruction: SYSTEM_PROMPT },
    });

    chat.messages.push({ role: "user", text: message });
    chat.messages.push({ role: "bot", text: response.text });
    await chat.save();

    res.json({ reply: response.text });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

router.delete("/history", auth, async (req, res) => {
  try {
    await Chat.deleteOne({ user: req.userId });
    res.json({ message: "Chat cleared" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;