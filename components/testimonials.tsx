import { Card } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Amara Okonkwo",
    role: "Cocoa Farmer, Nigeria",
    content:
      "AgriChain changed my life. I now get 40% more for my cocoa than before. The blockchain transparency gives me confidence.",
    rating: 5,
  },
  {
    name: "Kwame Mensah",
    role: "Coffee Producer, Ghana",
    content: "Instant payments mean I can invest back into my farm immediately. No more waiting 3 months for payment.",
    rating: 5,
  },
  {
    name: "Zainab Hassan",
    role: "Vegetable Farmer, Kenya",
    content:
      "The community feature helped me connect with other farmers. We now do bulk sales and get even better prices.",
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 sm:py-32 bg-card/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Trusted by Farmers Across Africa
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Real stories from farmers who are transforming their businesses
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-6 border-border/50">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-foreground/80 mb-4 leading-relaxed">{testimonial.content}</p>
              <div>
                <p className="font-semibold text-foreground">{testimonial.name}</p>
                <p className="text-sm text-foreground/60">{testimonial.role}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
