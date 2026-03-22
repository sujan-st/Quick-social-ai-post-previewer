const express = require("express")
const auth = require("../middleware/auth")

const router = express.Router()

const TONE_TRANSFORMS = {
  professional: (content) => {
    const phrases = [
      "I'm pleased to share",
      "We're excited to announce",
      "I'd like to highlight",
      "It's worth noting that",
    ]
    const randomPhrase = phrases[Math.floor(Math.random() * phrases.length)]

    let transformed = content
      .replace(/gonna/gi, "going to")
      .replace(/wanna/gi, "want to")
      .replace(/gotta/gi, "have to")
      .replace(/!/g, ".")
      .replace(/\.\./g, ".")

    if (transformed.length < 200) {
      transformed = `${randomPhrase} that ${transformed.charAt(0).toLowerCase()}${transformed.slice(1)}`
    }

    return transformed
  },

  funny: (content) => {
    const emojis = ["😂", "🤣", "😄", "🎉", "✨", "🔥", "💯"]
    const funnyAdditions = ["Plot twist: ", "Not gonna lie, ", "Okay but seriously, ", "Here's the tea: "]

    const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)]
    const randomAddition = funnyAdditions[Math.floor(Math.random() * funnyAdditions.length)]

    return `${randomAddition}${content} ${randomEmoji}`
  },

  hype: (content) => {
    const hypeEmojis = ["🚀", "🔥", "💪", "⚡", "🎯", "💥", "🌟"]
    const hypeStarters = ["LET'S GO! ", "THIS IS HUGE! ", "You're NOT ready for this! ", "BREAKING: "]

    const randomEmojis = hypeEmojis
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)
      .join("")
    const randomStarter = hypeStarters[Math.floor(Math.random() * hypeStarters.length)]

    let transformed = content.toUpperCase()
    if (transformed.length > 100) {
      transformed = content
    }

    return `${randomStarter}${transformed} ${randomEmojis}`
  },
}

router.post("/transform", auth, async (req, res) => {
  try {
    const { content, tone } = req.body

    if (!content || !tone) {
      return res.status(400).json({ message: "Content and tone are required" })
    }

    if (!TONE_TRANSFORMS[tone]) {
      return res.status(400).json({ message: "Invalid tone. Use: professional, funny, or hype" })
    }

    // simulate delay
    await new Promise((r) => setTimeout(r, 500))

    const transformedContent = TONE_TRANSFORMS[tone](content)

    res.json({ transformedContent: transformedContent.trim() })
  } catch (err) {
    console.error("Transform error:", err)
    res.status(500).json({ message: "Failed to transform content" })
  }
})

module.exports = router