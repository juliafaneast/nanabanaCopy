"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { ImageUpload } from "@/components/image-upload"
import { useState } from "react"

export function Editor() {
  const [prompt, setPrompt] = useState(
    "A futuristic city powered by nano technology, golden hour lighting, ultra detailed...",
  )

  return (
    <section id="editor" className="container py-20">
      <div className="text-center space-y-4 mb-12">
        <h2 className="text-3xl md:text-5xl font-bold text-balance">Try The AI Editor</h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
          Experience the power of nano-banana's natural language image editing. Transform any photo with simple text
          commands
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
        {/* Prompt Engine */}
        <Card className="p-6 space-y-6 bg-accent/20 border-primary/20">
          <div className="flex items-center gap-3">
            <div className="text-2xl">🍌</div>
            <h3 className="text-xl font-semibold text-card-foreground">Prompt Engine</h3>
          </div>
          <p className="text-sm text-muted-foreground">Transform your image with AI-powered editing</p>

          <div className="space-y-4">
            <div className="flex gap-2">
              <Button variant="default" className="flex-1 bg-primary text-primary-foreground">
                <span className="mr-2">🖼️</span>
                Image to Image
              </Button>
              <Button variant="outline" className="flex-1 bg-transparent">
                <span className="mr-2">📝</span>
                Text to Image
              </Button>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-card-foreground">AI Model Selection</label>
              <select className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground">
                <option>Nano Banana</option>
                <option>Flux Kontext</option>
              </select>
            </div>

            <ImageUpload />

            <div className="space-y-2">
              <label className="text-sm font-medium text-card-foreground flex items-center gap-2">
                <span className="text-lg">😊</span>
                Main Prompt
              </label>
              <Textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="min-h-32 bg-background text-foreground"
                placeholder="Describe how you want to transform your image..."
              />
            </div>

            <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-6 text-base">
              <span className="mr-2">✨</span>
              Generate Now
            </Button>
          </div>
        </Card>

        {/* Output Gallery */}
        <Card className="p-6 space-y-6 bg-accent/20 border-primary/20">
          <div className="flex items-center gap-3">
            <div className="text-2xl">🎨</div>
            <h3 className="text-xl font-semibold text-card-foreground">Output Gallery</h3>
          </div>
          <p className="text-sm text-muted-foreground">Your ultra-fast AI creations appear here instantly</p>

          <div className="aspect-square rounded-lg border-2 border-dashed border-border bg-muted/30 flex items-center justify-center">
            <div className="text-center space-y-3">
              <div className="text-6xl opacity-40">🖼️</div>
              <p className="text-sm font-medium text-muted-foreground">Ready for instant generation</p>
              <p className="text-xs text-muted-foreground">Enter your prompt and unleash the power</p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}
