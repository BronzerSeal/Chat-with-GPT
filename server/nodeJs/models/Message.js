const { Schema, model } = require("mongoose");

const messageSchema = new Schema(
  {
    chatId: { type: String, required: true },
    role: { type: String, enum: ["user", "assistant"] },
    content: { type: String, required: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

// Индекс для быстрого поиска сообщений по chatId и сортировки по времени
messageSchema.index({ chatId: 1, createdAt: 1 });

module.exports = model("Message", messageSchema);
