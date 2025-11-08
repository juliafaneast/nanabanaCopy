"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"

export function ImageUpload() {
  const [image, setImage] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setImage(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-card-foreground flex items-center gap-2">
        <span className="text-lg">📷</span>
        Reference Image 0/9
      </label>

      <div
        onClick={() => fileInputRef.current?.click()}
        className="border-2 border-dashed border-border rounded-lg p-8 hover:border-primary/50 transition-colors cursor-pointer bg-background"
      >
        {image ? (
          <div className="relative">
            <img src={image || "/placeholder.svg"} alt="Uploaded" className="w-full h-48 object-cover rounded-lg" />
            <Button
              variant="destructive"
              size="sm"
              className="absolute top-2 right-2"
              onClick={(e) => {
                e.stopPropagation()
                setImage(null)
              }}
            >
              Remove
            </Button>
          </div>
        ) : (
          <div className="text-center space-y-2">
            <div className="text-4xl">+</div>
            <div className="text-sm text-muted-foreground">
              <div>Add Image</div>
              <div className="text-xs">Max 50MB</div>
            </div>
          </div>
        )}
      </div>

      <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
    </div>
  )
}
