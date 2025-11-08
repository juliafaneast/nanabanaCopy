import { Card } from "@/components/ui/card"

export function Features() {
  const features = [
    {
      icon: "🎨",
      title: "AI-Powered Editing",
      description: "Transform images using natural language prompts with advanced AI technology",
    },
    {
      icon: "⚡",
      title: "Lightning Fast",
      description: "Get results in seconds with our optimized processing pipeline",
    },
    {
      icon: "🎯",
      title: "Precise Control",
      description: "Fine-tune every detail with intuitive controls and parameters",
    },
    {
      icon: "🔄",
      title: "Batch Processing",
      description: "Edit multiple images simultaneously for maximum efficiency",
    },
  ]

  return (
    <section className="container py-20 bg-secondary/30">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature, index) => (
          <Card key={index} className="p-6 space-y-3 hover:shadow-lg transition-shadow">
            <div className="text-4xl">{feature.icon}</div>
            <h3 className="text-lg font-semibold text-card-foreground">{feature.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
          </Card>
        ))}
      </div>
    </section>
  )
}
