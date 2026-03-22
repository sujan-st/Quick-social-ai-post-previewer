import { NextResponse } from "next/server"
import { getDraftsStore, getUserIdFromToken } from "@/lib/drafts-store"

export async function DELETE(request, { params }) {
  const userId = getUserIdFromToken(request.headers.get("authorization"))

  if (!userId) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
  }

  const { id } = await params
  const draftsStore = getDraftsStore()
  const userDrafts = draftsStore.get(userId) || []
  const draftIndex = userDrafts.findIndex((d) => d._id === id)

  if (draftIndex === -1) {
    return NextResponse.json({ message: "Draft not found" }, { status: 404 })
  }

  userDrafts.splice(draftIndex, 1)
  draftsStore.set(userId, userDrafts)

  return NextResponse.json({ message: "Draft deleted" })
}
