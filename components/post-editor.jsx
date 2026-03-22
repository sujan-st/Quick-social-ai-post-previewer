"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { RotateCcw } from "lucide-react"

const CHAR_LIMITS = {
  twitter: 280,
  linkedin: 3000,
  instagram: 2200,
}

export function PostEditor({ content, onChange, aiContent, onReset }) {
  const charCount = content.length

  const getCharStatus = (limit) => {
    const percentage = (charCount / limit) * 100
    if (percentage >= 100) return "destructive"
    if (percentage >= 80) return "secondary"
    return "outline"
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-4">
        <CardTitle className="text-lg">Post Content</CardTitle>
        {aiContent && (
          <Button variant="ghost" size="sm" onClick={onReset}>
            <RotateCcw className="h-4 w-4 mr-2" />
            Reset to Original
          </Button>
        )}
      </CardHeader>
      <CardContent className="space-y-4">
        <Textarea
          placeholder="What's on your mind? Write your social media post here..."
          value={content}
          onChange={(e) => onChange(e.target.value)}
          className="min-h-[200px] resize-none"
        />

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm text-muted-foreground mr-2">Character count:</span>
          <Badge variant={getCharStatus(CHAR_LIMITS.twitter)}>
            Twitter: {charCount}/{CHAR_LIMITS.twitter}
          </Badge>
          <Badge variant={getCharStatus(CHAR_LIMITS.linkedin)}>
            LinkedIn: {charCount}/{CHAR_LIMITS.linkedin}
          </Badge>
          <Badge variant={getCharStatus(CHAR_LIMITS.instagram)}>
            Instagram: {charCount}/{CHAR_LIMITS.instagram}
          </Badge>
        </div>

        {aiContent && (
          <div className="pt-4 border-t border-border">
            <p className="text-sm font-medium text-foreground mb-2">AI-Transformed Version:</p>
            <div className="bg-secondary/50 rounded-lg p-4">
              <p className="text-foreground whitespace-pre-wrap">{aiContent}</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
