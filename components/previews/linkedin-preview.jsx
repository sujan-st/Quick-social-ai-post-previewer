"use client"

import { ThumbsUp, MessageSquare, Repeat, Send, MoreHorizontal, Globe } from "lucide-react"

export function LinkedInPreview({ content }) {
  const displayContent = content || "Your post preview will appear here..."
  const isOverLimit = content.length > 3000

  return (
    <div className="bg-background border border-border rounded-xl overflow-hidden">
      <div className="p-4">
        <div className="flex items-start gap-3">
          <div className="w-12 h-12 rounded-full bg-primary/20 flex-shrink-0" />
          <div className="flex-1">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-semibold text-foreground">Your Name</p>
                <p className="text-xs text-muted-foreground">Your headline here</p>
                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  now · <Globe className="h-3 w-3" />
                </p>
              </div>
              <MoreHorizontal className="h-5 w-5 text-muted-foreground" />
            </div>
          </div>
        </div>

        <div className="mt-4">
          <p className={`text-foreground whitespace-pre-wrap break-words ${isOverLimit ? "text-destructive" : ""}`}>
            {displayContent}
          </p>
          {isOverLimit && <p className="text-xs text-destructive mt-2">⚠️ Exceeds LinkedIn's 3000 character limit</p>}
        </div>

        <div className="flex items-center gap-2 mt-4 pt-2 text-xs text-muted-foreground">
          <span>👍 24</span>
          <span>·</span>
          <span>3 comments</span>
        </div>

        <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground">
            <ThumbsUp className="h-4 w-4" />
            <span className="text-sm">Like</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground">
            <MessageSquare className="h-4 w-4" />
            <span className="text-sm">Comment</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground">
            <Repeat className="h-4 w-4" />
            <span className="text-sm">Repost</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground">
            <Send className="h-4 w-4" />
            <span className="text-sm">Send</span>
          </button>
        </div>
      </div>
    </div>
  )
}
