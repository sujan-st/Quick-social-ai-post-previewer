const express = require("express")
const mongoose = require("mongoose")
const auth = require("../middleware/auth")
const Draft = require("../models/Draft")

const router = express.Router()

// get all drafts for user
router.get("/", auth, async (req, res) => {
  try {
    const drafts = await Draft.find({ userId: req.user.userId }).sort({ createdAt: -1 })
    res.json({ drafts })
  } catch (err) {
    console.error("Error fetching drafts", err)
    res.status(500).json({ message: "Failed to fetch drafts" })
  }
})

// create new draft
router.post("/", auth, async (req, res) => {
  try {
    const { originalContent, aiContent, tone } = req.body

    if (!originalContent) {
      return res.status(400).json({ message: "Original content is required" })
    }

    const draft = await Draft.create({
      userId: req.user.userId,
      originalContent,
      aiContent: aiContent || null,
      tone: tone || null,
    })

    res.json({ draft })
  } catch (err) {
    console.error("Error saving draft", err)
    res.status(500).json({ message: "Failed to save draft" })
  }
})

// delete draft by id
router.delete("/:id", auth, async (req, res) => {
  try {
    const { id } = req.params
    
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid draft ID" })
    }
    
    const result = await Draft.deleteOne({ _id: new mongoose.Types.ObjectId(id), userId: req.user.userId })
    
    if (result.deletedCount === 0) {
      return res.status(404).json({ message: "Draft not found" })
    }
    
    res.json({ message: "Draft deleted" })
  } catch (err) {
    console.error("Error deleting draft", err)
    res.status(500).json({ message: "Failed to delete draft" })
  }
})

module.exports = router