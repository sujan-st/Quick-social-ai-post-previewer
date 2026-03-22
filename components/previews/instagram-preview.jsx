"use client"

import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal } from "lucide-react"

export function InstagramPreview({ content }) {
  const displayContent = content || "Your post preview will appear here..."
  const isOverLimit = content.length > 2200

  return (
    <div className="bg-background border border-border rounded-xl overflow-hidden">
      <div className="flex items-center justify-between p-3 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent" />
          <span className="font-semibold text-foreground text-sm">yourhandle</span>
        </div>
        <MoreHorizontal className="h-5 w-5 text-foreground" />
      </div>

      <div className="aspect-square bg-secondary flex items-center justify-center">
        <p className="text-muted-foreground text-sm">Image Preview</p>
      </div>

      <div className="p-3">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-4">
            <Heart className="h-6 w-6 text-foreground cursor-pointer hover:text-muted-foreground transition-colors" />
            <MessageCircle className="h-6 w-6 text-foreground cursor-pointer hover:text-muted-foreground transition-colors" />
            <Send className="h-6 w-6 text-foreground cursor-pointer hover:text-muted-foreground transition-colors" />
          </div>
          <Bookmark className="h-6 w-6 text-foreground cursor-pointer hover:text-muted-foreground transition-colors" />
        </div>

        <p className="font-semibold text-foreground text-sm mb-1">1,234 likes</p>

        <div>
          <span className="font-semibold text-foreground text-sm mr-2">yourhandle</span>
          <span
            className={`text-foreground text-sm whitespace-pre-wrap break-words ${isOverLimit ? "text-destructive" : ""}`}
          >
            {displayContent}
          </span>
        </div>
        {isOverLimit && <p className="text-xs text-destructive mt-2">⚠️ Exceeds Instagram's 2200 character limit</p>}

        <p className="text-xs text-muted-foreground mt-2">View all 24 comments</p>
        <p className="text-xs text-muted-foreground mt-1 uppercase">Just now</p>
      </div>
    </div>
  )
}
