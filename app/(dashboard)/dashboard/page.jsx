"use client"

import { useState } from "react"
import { PostEditor } from "@/components/post-editor"
import { SocialPreviews } from "@/components/social-previews"
import { ToneChanger } from "@/components/tone-changer"
import { Button } from "@/components/ui/button"
import { Save, Loader2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { Toaster } from "@/components/ui/toaster"

export default function DashboardPage() {
  const { toast } = useToast()
  const [content, setContent] = useState("")
  const [aiContent, setAiContent] = useState("")
  const [activeTone, setActiveTone] = useState(null)
  const [isTransforming, setIsTransforming] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  const displayContent = aiContent || content

  const handleToneChange = async (tone) => {
    if (!content.trim()) {
      toast({
        title: "No content",
        description: "Please write some content first",
        variant: "destructive",
      })
      return
    }

    setIsTransforming(true)
    setActiveTone(tone)

    try {
      const token = localStorage.getItem("token")
      const res = await fetch("/api/ai/transform", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ content, tone }),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.message || "Failed to transform")
      }

      setAiContent(data.transformedContent)
      toast({
        title: "Tone applied!",
        description: `Your post has been transformed to ${tone} tone`,
      })
    } catch (err) {
      toast({
        title: "Error",
        description: err.message,
        variant: "destructive",
      })
      setActiveTone(null)
    } finally {
      setIsTransforming(false)
    }
  }

  const handleReset = () => {
    setAiContent("")
    setActiveTone(null)
  }

  const handleSaveDraft = async () => {
    if (!content.trim()) {
      toast({
        title: "No content",
        description: "Please write some content first",
        variant: "destructive",
      })
      return
    }

    setIsSaving(true)

    try {
      const token = localStorage.getItem("token")
      const res = await fetch("/api/drafts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          originalContent: content,
          aiContent: aiContent || null,
          tone: activeTone,
        }),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.message || "Failed to save")
      }

      toast({
        title: "Draft saved!",
        description: "Your post has been saved to drafts",
      })
    } catch (err) {
      toast({
        title: "Error",
        description: err.message,
        variant: "destructive",
      })
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="p-4 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-foreground">Create Post</h1>
            <p className="text-muted-foreground mt-1">Write and preview your social media posts</p>
          </div>
          <Button onClick={handleSaveDraft} disabled={isSaving || !content.trim()}>
            {isSaving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
            Save Draft
          </Button>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <PostEditor content={content} onChange={setContent} aiContent={aiContent} onReset={handleReset} />
            <ToneChanger onToneChange={handleToneChange} activeTone={activeTone} isLoading={isTransforming} />
          </div>
          <div>
            <SocialPreviews content={displayContent} />
          </div>
        </div>
      </div>
      <Toaster />
    </div>
  )
}
