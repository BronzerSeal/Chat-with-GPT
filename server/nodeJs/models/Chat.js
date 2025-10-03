const { Schema, model } = require("mongoose");

const chatSchema = new Schema(
  {
    title: { type: String, required: true },
    _id: { type: String, required: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

module.exports = model("Chat", chatSchema);
