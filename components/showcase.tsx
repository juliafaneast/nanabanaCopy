import { Card } from "@/components/ui/card"

export function Showcase() {
  const examples = [
    {
      before: "/portrait-photo-before-editing.jpg",
      after: "/portrait-with-futuristic-city-background.jpg",
      prompt: "Add a futuristic city background",
    },
    {
      before: "/product-photo-simple-background.jpg",
      after: "/product-in-studio-lighting-professional.jpg",
      prompt: "Professional studio lighting setup",
    },
    {
      before: "/landscape-photo-daytime.jpg",
      after: "/landscape-photo-golden-hour-sunset.jpg",
      prompt: "Transform to golden hour sunset",
    },
    {
      before: "/casual-portrait-photo.jpg",
      after: "/portrait-in-formal-business-attire.jpg",
      prompt: "Change to formal business attire",
    },
  ]

  return (
    <section id="showcase" className="container py-20 bg-secondary/30">
      <div className="text-center space-y-4 mb-12">
        <div className="text-4xl mb-4">🎯</div>
        <h2 className="text-3xl md:text-5xl font-bold text-balance">Showcase Gallery</h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
          See the magic of Nano Banana in action with real transformation examples
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {examples.map((example, index) => (
          <Card key={index} className="p-6 space-y-4 hover:shadow-xl transition-shadow">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <p className="text-xs font-medium text-muted-foreground">Before</p>
                <img
                  src={example.before || "/placeholder.svg"}
                  alt="Before"
                  className="w-full aspect-square object-cover rounded-lg"
                />
              </div>
              <div className="space-y-2">
                <p className="text-xs font-medium text-muted-foreground">After</p>
                <img
                  src={example.after || "/placeholder.svg"}
                  alt="After"
                  className="w-full aspect-square object-cover rounded-lg"
                />
              </div>
            </div>
            <div className="pt-2">
              <p className="text-sm font-medium text-card-foreground">"{example.prompt}"</p>
            </div>
          </Card>
        ))}
      </div>
    </section>
  )
}
