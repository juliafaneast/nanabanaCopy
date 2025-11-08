import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export function FAQ() {
  const faqs = [
    {
      question: "What is Nano Banana?",
      answer:
        "Nano Banana is an advanced AI-powered image editing tool that uses natural language processing to transform images. Simply describe what you want, and our AI will make it happen with precision and speed.",
    },
    {
      question: "How does the image upload work?",
      answer:
        "You can upload up to 9 reference images (max 50MB each) by clicking the upload area or dragging and dropping files. Supported formats include JPG, PNG, and WebP.",
    },
    {
      question: "What makes Nano Banana different from other AI editors?",
      answer:
        "Nano Banana offers superior character consistency, scene preservation, and supports multi-image batch processing. Our model outperforms competitors like Flux Kontext in both speed and quality.",
    },
    {
      question: "Can I use Nano Banana for commercial projects?",
      answer:
        "Yes! All images generated with Nano Banana can be used for commercial purposes. Check our pricing page for different plan options suitable for businesses.",
    },
    {
      question: "How long does it take to process an image?",
      answer:
        "Most edits are completed in 5-15 seconds depending on complexity. Batch processing multiple images may take slightly longer but is highly optimized for efficiency.",
    },
    {
      question: "Is there a free trial available?",
      answer:
        "Yes! New users get free credits to try out Nano Banana. Sign up now to start transforming your images with AI.",
    },
  ]

  return (
    <section id="faq" className="container py-20 bg-secondary/30">
      <div className="text-center space-y-4 mb-12">
        <div className="text-4xl mb-4">❓</div>
        <h2 className="text-3xl md:text-5xl font-bold text-balance">Frequently Asked Questions</h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
          Everything you need to know about Nano Banana
        </p>
      </div>

      <div className="max-w-3xl mx-auto">
        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="bg-card border border-border rounded-lg px-6">
              <AccordionTrigger className="text-left font-semibold text-card-foreground hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
