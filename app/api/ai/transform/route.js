import { NextResponse } from "next/server"

const TONE_TRANSFORMS = {
  professional: (content) => {
    // Make it more formal and business-like
    const phrases = [
      "I'm pleased to share",
      "We're excited to announce",
      "I'd like to highlight",
      "It's worth noting that",
    ]
    const randomPhrase = phrases[Math.floor(Math.random() * phrases.length)]

    // Clean up casual language
    let transformed = content
      .replace(/gonna/gi, "going to")
      .replace(/wanna/gi, "want to")
      .replace(/gotta/gi, "have to")
      .replace(/!/g, ".")
      .replace(/\.\./g, ".")

    // Add professional opener if not too long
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

    // Convert to more energetic language
    let transformed = content.toUpperCase()
    if (transformed.length > 100) {
      transformed = content // Keep original case for longer posts
    }

    return `${randomStarter}${transformed} ${randomEmojis}`
  },
}

export async function POST(request) {
  try {
    const authHeader = request.headers.get("authorization")
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
    }

    const { content, tone } = await request.json()

    if (!content || !tone) {
      return NextResponse.json({ message: "Content and tone are required" }, { status: 400 })
    }

    if (!TONE_TRANSFORMS[tone]) {
      return NextResponse.json({ message: "Invalid tone. Use: professional, funny, or hype" }, { status: 400 })
    }

    // Simulate a small delay like a real AI would have
    await new Promise((resolve) => setTimeout(resolve, 500))

    const transformedContent = TONE_TRANSFORMS[tone](content)

    return NextResponse.json({
      transformedContent: transformedContent.trim(),
    })
  } catch (error) {
    console.error("Transform error:", error)
    return NextResponse.json({ message: "Failed to transform content" }, { status: 500 })
  }
}
