const mongoose = require("mongoose")

const draftSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  originalContent: { type: String, required: true },
  aiContent: { type: String, default: null },
  tone: { type: String, default: null },
}, { timestamps: true })

module.exports = mongoose.model("Draft", draftSchema)