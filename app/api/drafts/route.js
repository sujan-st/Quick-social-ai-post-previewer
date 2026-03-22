import { NextResponse } from "next/server"
import { getDraftsStore, getUserIdFromToken } from "@/lib/drafts-store"

export async function GET(request) {
  const userId = getUserIdFromToken(request.headers.get("authorization"))

  if (!userId) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
  }

  const draftsStore = getDraftsStore()
  const userDrafts = draftsStore.get(userId) || []

  return NextResponse.json({
    drafts: userDrafts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)),
  })
}

export async function POST(request) {
  const userId = getUserIdFromToken(request.headers.get("authorization"))

  if (!userId) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
  }

  try {
    const { originalContent, aiContent, tone } = await request.json()

    if (!originalContent) {
      return NextResponse.json({ message: "Original content is required" }, { status: 400 })
    }

    const draft = {
      _id: "draft_" + Date.now(),
      userId,
      originalContent,
      aiContent: aiContent || null,
      tone: tone || null,
      createdAt: new Date().toISOString(),
    }

    const draftsStore = getDraftsStore()
    const userDrafts = draftsStore.get(userId) || []
    userDrafts.push(draft)
    draftsStore.set(userId, userDrafts)

    return NextResponse.json({ draft })
  } catch (error) {
    return NextResponse.json({ message: "Failed to save draft" }, { status: 500 })
  }
}
