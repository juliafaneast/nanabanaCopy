import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Digital Artist",
      avatar: "/professional-woman-smiling.png",
      content:
        "Nano Banana has completely transformed my workflow. The AI editing is incredibly intuitive and produces stunning results every time.",
      rating: 5,
    },
    {
      name: "Michael Chen",
      role: "Product Photographer",
      avatar: "/professional-man-smiling.png",
      content:
        "The batch processing feature saves me hours every week. The quality is consistent and the natural language prompts make it so easy to use.",
      rating: 5,
    },
    {
      name: "Emily Rodriguez",
      role: "Content Creator",
      avatar: "/creative-woman-smiling.jpg",
      content:
        "I love how fast and precise the edits are. It understands exactly what I want and delivers perfect results instantly.",
      rating: 5,
    },
    {
      name: "David Kim",
      role: "Marketing Director",
      avatar: "/business-professional-smiling.jpg",
      content:
        "Game-changer for our team! We can create multiple variations of product images in minutes. The ROI has been incredible.",
      rating: 5,
    },
  ]

  return (
    <section id="testimonials" className="container py-20">
      <div className="text-center space-y-4 mb-12">
        <div className="text-4xl mb-4">⭐</div>
        <h2 className="text-3xl md:text-5xl font-bold text-balance">What Our Users Say</h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
          Trusted by thousands of creators, designers, and businesses worldwide
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {testimonials.map((testimonial, index) => (
          <Card key={index} className="p-6 space-y-4 hover:shadow-lg transition-shadow">
            <div className="flex gap-1">
              {[...Array(testimonial.rating)].map((_, i) => (
                <span key={i} className="text-primary text-xl">
                  ⭐
                </span>
              ))}
            </div>
            <p className="text-card-foreground leading-relaxed">"{testimonial.content}"</p>
            <div className="flex items-center gap-3 pt-2">
              <Avatar>
                <AvatarImage src={testimonial.avatar || "/placeholder.svg"} alt={testimonial.name} />
                <AvatarFallback>{testimonial.name[0]}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold text-card-foreground">{testimonial.name}</p>
                <p className="text-sm text-muted-foreground">{testimonial.role}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  )
}
