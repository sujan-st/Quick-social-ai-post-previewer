"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Sparkles, Briefcase, Laugh, Flame, Loader2 } from "lucide-react"

const TONES = [
  { id: "professional", label: "Professional", icon: Briefcase, description: "Formal and business-appropriate" },
  { id: "funny", label: "Funny", icon: Laugh, description: "Witty and humorous" },
  { id: "hype", label: "Hype", icon: Flame, description: "Exciting and energetic" },
]

export function ToneChanger({ onToneChange, activeTone, isLoading }) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          <CardTitle className="text-lg">AI Tone Changer</CardTitle>
        </div>
        <CardDescription>Transform your post with AI-powered tone adjustments</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {TONES.map((tone) => {
            const Icon = tone.icon
            const isActive = activeTone === tone.id
            const isLoadingThis = isLoading && activeTone === tone.id

            return (
              <Button
                key={tone.id}
                variant={isActive ? "default" : "outline"}
                className="h-auto py-4 flex-col gap-2"
                onClick={() => onToneChange(tone.id)}
                disabled={isLoading}
              >
                {isLoadingThis ? <Loader2 className="h-5 w-5 animate-spin" /> : <Icon className="h-5 w-5" />}
                <span className="font-medium">{tone.label}</span>
                <span className="text-xs opacity-70">{tone.description}</span>
              </Button>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
