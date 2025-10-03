const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const axios = require("axios");
const config = require("config");
const Chat = require("./models/Chat");
const Message = require("./models/Message");

const app = express();
app.use(cors());
app.use(express.json());

//  Получить все чаты
app.get("/chats", async (req, res) => {
  try {
    const chats = await Chat.find().sort({ createdAt: -1 });
    res.json(chats);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//создаем чат
app.post("/chats/createChat", async (req, res) => {
  try {
    const { title, _id } = req.body;

    if (!title || !_id) {
      return res.status(400).json({ error: "Title и _id обязательны" });
    }

    const newChat = new Chat({ title, _id });
    await newChat.save();

    res.status(201).json(newChat);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// удаляем чат
app.post("/chats/deleteChat", async (req, res) => {
  try {
    const { _id } = req.body;

    if (!_id) {
      return res.status(400).json({ error: "_id обязателен" });
    }

    const deletedChat = await Chat.findByIdAndDelete(_id);

    if (!deletedChat) {
      return res.status(404).json({ error: "Чат не найден" });
    }

    await Message.deleteMany({ chatId: _id });

    res.status(200).json({ message: "Чат удалён", chat: deletedChat });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. Получить сообщения для конкретного чата
app.get("/chats/:chatId/getMessages", async (req, res) => {
  try {
    const messages = await Message.find({ chatId: req.params.chatId }).sort({
      createdAt: 1,
    });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//  Добавить новое сообщение (и отправить вопрос нейросети)
app.post("/chats/:chatId/askMessage", async (req, res) => {
  const { content } = req.body;
  const chatId = req.params.chatId;

  if (!content || !content.trim()) {
    return res.status(400).json({ error: "Сообщение не может быть пустым" });
  }

  try {
    const chatExists = await Chat.findById(chatId);
    if (!chatExists) {
      return res.status(404).json({ error: "Чат не найден" });
    }

    const userMessage = new Message({
      chatId,
      role: "user",
      content,
    });
    await userMessage.save();

    const response = await axios.post("http://127.0.0.1:8000/ask", {
      question: content,
    });
    const gptAnswer = response.data.answer;

    const assistantMessage = new Message({
      chatId,
      role: "assistant",
      content: gptAnswer,
    });
    await assistantMessage.save();

    res.json({ userMessage, assistantMessage });
  } catch (err) {
    console.error("Ошибка при добавлении сообщения:", err);
    res.status(500).json({ error: "Ошибка при обработке сообщения" });
  }
});

const PORT = config.get("port") ?? 8080;

async function start() {
  try {
    await mongoose.connect(config.get("mongoUri"));
    console.log(`MongoDB connected.`);
    app.listen(PORT, () =>
      console.log(`🚀 Server has been started on port ${PORT}...`)
    );
  } catch (e) {
    console.log(e.message);
    process.exit(1);
  }
}

start();
