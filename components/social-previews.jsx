"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TwitterPreview } from "@/components/previews/twitter-preview"
import { LinkedInPreview } from "@/components/previews/linkedin-preview"
import { InstagramPreview } from "@/components/previews/instagram-preview"

export function SocialPreviews({ content }) {
  const [activeTab, setActiveTab] = useState("twitter")

  return (
    <Card className="sticky top-4">
      <CardHeader>
        <CardTitle className="text-lg">Live Previews</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3 mb-4">
            <TabsTrigger value="twitter">Twitter</TabsTrigger>
            <TabsTrigger value="linkedin">LinkedIn</TabsTrigger>
            <TabsTrigger value="instagram">Instagram</TabsTrigger>
          </TabsList>
          <TabsContent value="twitter">
            <TwitterPreview content={content} />
          </TabsContent>
          <TabsContent value="linkedin">
            <LinkedInPreview content={content} />
          </TabsContent>
          <TabsContent value="instagram">
            <InstagramPreview content={content} />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
