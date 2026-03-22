// This ensures both the main drafts route and delete route share the same data

const draftsStore = new Map()

export function getDraftsStore() {
  return draftsStore
}

export function getUserIdFromToken(authHeader) {
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return null
  }
  try {
    const token = authHeader.split(" ")[1]
    const decoded = JSON.parse(Buffer.from(token.split("_")[1], "base64").toString())
    return decoded.userId
  } catch {
    return null
  }
}
