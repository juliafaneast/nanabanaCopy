import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export function Hero() {
  return (
    <section className="container py-20 md:py-32 relative">
      {/* Decorative banana elements */}
      <div className="absolute left-10 top-20 text-6xl opacity-20 rotate-12">🍌</div>
      <div className="absolute right-10 top-20 text-6xl opacity-20 -rotate-12">🍌</div>

      <div className="mx-auto max-w-4xl text-center space-y-8">
        <Badge variant="secondary" className="px-4 py-2">
          <span className="mr-2">🍌</span>
          The AI model that outperforms Flux Kontext
          <span className="ml-2">→</span>
        </Badge>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-balance">Nano Banana</h1>

        <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto text-balance leading-relaxed">
          Transform any image with simple text prompts. Nano-banana's advanced model delivers consistent character
          editing and scene preservation that surpasses Flux Kontext. Experience the future of AI image editing.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-base px-8">
            Start Editing
            <span className="ml-2">✨</span>
          </Button>
          <Button size="lg" variant="outline" className="text-base px-8 bg-transparent">
            View Examples
          </Button>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-8 pt-8 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <span className="text-lg">🎯</span>
            <span>One-shot editing</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lg">⚡</span>
            <span>Multi-image support</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lg">💬</span>
            <span>Natural language</span>
          </div>
        </div>
      </div>
    </section>
  )
}
