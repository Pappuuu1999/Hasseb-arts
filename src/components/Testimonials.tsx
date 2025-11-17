import { Star } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Mitchell",
      role: "Restaurant Owner, The Golden Spoon",
      content: "Haseeb's food photography transformed our menu completely. The images are so stunning that our customers often order dishes just based on how they look in the photos. Our social media engagement has increased by 300%!",
      rating: 5,
    },
    {
      name: "David Chen",
      role: "Hotel Manager, Grand Plaza Hotel",
      content: "Working with Haseeb was an absolute pleasure. The hotel photography he delivered exceeded all our expectations. Every shot captures the luxury and elegance of our property perfectly. Our booking rates have significantly improved since updating our website with his photos.",
      rating: 5,
    },
    {
      name: "Emily Rodriguez",
      role: "Marketing Director, Coastal Resorts",
      content: "Professional, creative, and incredibly talented. Haseeb understood our brand vision immediately and delivered photos that tell our story beautifully. The attention to detail in every shot is remarkable. Highly recommended!",
      rating: 5,
    },
  ];

  return (
    <section className="min-h-screen flex items-center py-20 bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Client Testimonials</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Hear what clients say about working with Haseeb Arts
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-background p-8 rounded-lg border border-border hover-lift animate-fade-in space-y-4"
            >
              {/* Star Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>

              {/* Testimonial Content */}
              <p className="text-muted-foreground italic leading-relaxed">
                "{testimonial.content}"
              </p>

              {/* Client Info */}
              <div className="pt-4 border-t border-border">
                <p className="font-semibold text-foreground">{testimonial.name}</p>
                <p className="text-sm text-muted-foreground">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
