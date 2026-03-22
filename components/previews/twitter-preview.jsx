"use client"

import { Heart, MessageCircle, Repeat2, Share, MoreHorizontal, BadgeCheck } from "lucide-react"

export function TwitterPreview({ content }) {
  const displayContent = content || "Your post preview will appear here..."
  const isOverLimit = content.length > 280

  return (
    <div className="bg-background border border-border rounded-xl overflow-hidden">
      <div className="p-4">
        <div className="flex gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/20 flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1">
              <span className="font-bold text-foreground text-sm">Your Name</span>
              <BadgeCheck className="h-4 w-4 text-primary fill-primary" />
              <span className="text-muted-foreground text-sm">@yourhandle · now</span>
              <MoreHorizontal className="h-4 w-4 text-muted-foreground ml-auto" />
            </div>
            <p
              className={`mt-1 text-foreground whitespace-pre-wrap break-words ${isOverLimit ? "text-destructive" : ""}`}
            >
              {displayContent}
            </p>
            {isOverLimit && <p className="text-xs text-destructive mt-2">⚠️ Exceeds Twitter's 280 character limit</p>}
            <div className="flex items-center justify-between mt-3 text-muted-foreground max-w-md">
              <button className="flex items-center gap-1 hover:text-primary transition-colors">
                <MessageCircle className="h-4 w-4" />
                <span className="text-xs">12</span>
              </button>
              <button className="flex items-center gap-1 hover:text-accent transition-colors">
                <Repeat2 className="h-4 w-4" />
                <span className="text-xs">5</span>
              </button>
              <button className="flex items-center gap-1 hover:text-destructive transition-colors">
                <Heart className="h-4 w-4" />
                <span className="text-xs">48</span>
              </button>
              <button className="flex items-center gap-1 hover:text-primary transition-colors">
                <Share className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
