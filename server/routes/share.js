const express = require("express");
const crypto = require("crypto");
const Chat = require("../models/Chat");
const SharedChat = require("../models/SharedChat");
const auth = require("../middleware/auth");

const router = express.Router();

// Share link create (login venum)
router.post("/", auth, async (req, res) => {
  try {
    const chat = await Chat.findOne({ user: req.userId });
    if (!chat || chat.messages.length === 0) {
      return res.status(400).json({ error: "Nothing to share yet" });
    }

    const shareId = crypto.randomBytes(8).toString("hex");
    await SharedChat.create({
      shareId,
      messages: chat.messages.map((m) => ({ role: m.role, text: m.text })),
    });

    res.json({ shareId });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

// Shared chat paakka (login venaam)
router.get("/:id", async (req, res) => {
  try {
    const shared = await SharedChat.findOne({ shareId: req.params.id });
    if (!shared) {
      return res.status(404).json({ error: "This link is invalid or has expired" });
    }
    res.json({
      messages: shared.messages.map((m) => ({ role: m.role, text: m.text })),
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;