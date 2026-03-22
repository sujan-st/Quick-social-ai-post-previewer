"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { Toaster } from "@/components/ui/toaster"
import { Trash2, Edit, FileText, Loader2, RefreshCw } from "lucide-react"
import Link from "next/link"

export default function DraftsPage() {
  const { toast } = useToast()
  const [drafts, setDrafts] = useState([])
  const [loading, setLoading] = useState(true)
  const [deleting, setDeleting] = useState(null)

  const fetchDrafts = async () => {
    setLoading(true)
    try {
      const token = localStorage.getItem("token")
      const res = await fetch("/api/drafts", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.message || "Failed to fetch drafts")
      }

      setDrafts(data.drafts || [])
    } catch (err) {
      toast({
        title: "Error",
        description: err.message,
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDrafts()
  }, [])

  const handleDelete = async (id) => {
    setDeleting(id)
    try {
      const token = localStorage.getItem("token")
      const res = await fetch(`/api/drafts/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.message || "Failed to delete")
      }

      setDrafts(drafts.filter((d) => d._id !== id))
      toast({
        title: "Deleted",
        description: "Draft has been deleted",
      })
    } catch (err) {
      toast({
        title: "Error",
        description: err.message,
        variant: "destructive",
      })
    } finally {
      setDeleting(null)
    }
  }

  return (
    <div className="p-4 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-foreground">My Drafts</h1>
            <p className="text-muted-foreground mt-1">Manage your saved post drafts</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={fetchDrafts} disabled={loading}>
              <RefreshCw className={`mr-2 h-4 w-4 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </Button>
            <Link href="/dashboard">
              <Button>
                <Edit className="mr-2 h-4 w-4" />
                New Post
              </Button>
            </Link>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : drafts.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <FileText className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">No drafts yet</h3>
              <p className="text-muted-foreground mb-4">Start creating posts to save them as drafts</p>
              <Link href="/dashboard">
                <Button>Create Your First Post</Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {drafts.map((draft) => (
              <Card key={draft._id}>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2">
                      <CardTitle className="text-base">Draft</CardTitle>
                      {draft.tone && (
                        <Badge variant="secondary" className="capitalize">
                          {draft.tone}
                        </Badge>
                      )}
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-destructive hover:text-destructive hover:bg-destructive/10"
                      onClick={() => handleDelete(draft._id)}
                      disabled={deleting === draft._id}
                    >
                      {deleting === draft._id ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Trash2 className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <p className="text-xs font-medium text-muted-foreground mb-1">Original</p>
                    <p className="text-foreground text-sm whitespace-pre-wrap">{draft.originalContent}</p>
                  </div>
                  {draft.aiContent && (
                    <div className="pt-3 border-t border-border">
                      <p className="text-xs font-medium text-muted-foreground mb-1">AI Version ({draft.tone})</p>
                      <p className="text-foreground text-sm whitespace-pre-wrap">{draft.aiContent}</p>
                    </div>
                  )}
                  <p className="text-xs text-muted-foreground">
                    Created: {new Date(draft.createdAt).toLocaleDateString()}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
      <Toaster />
    </div>
  )
}
