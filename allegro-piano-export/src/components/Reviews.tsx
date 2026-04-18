import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Sarah W.",
    role: "Music Teacher, BSD",
    text: "Excellent service and a stunning showroom. The team helped me find the perfect upright for my students — patient, knowledgeable, and genuinely passionate.",
  },
  {
    name: "Andre P.",
    role: "Concert Pianist",
    text: "I have purchased two pianos from Allegro over the years. Their tuning service is second to none, and their selection rivals any showroom in Jakarta.",
  },
  {
    name: "Linda K.",
    role: "Parent",
    text: "We bought our daughter's first piano here. The owner spent hours guiding us. Delivery was flawless. Highly recommended for families.",
  },
];

export const Reviews = () => {
  return (
    <section id="reviews" className="py-24 md:py-32 bg-gradient-warm">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <span className="inline-block text-xs uppercase tracking-[0.25em] text-accent font-medium mb-4">
            Testimonials
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6 key-accent key-accent-center">
            Loved by musicians across Indonesia
          </h2>
          <div className="flex items-center justify-center gap-3 mt-10">
            <div className="flex items-center gap-1 text-gold">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-current" />
              ))}
            </div>
            <span className="font-serif text-2xl text-foreground">4.9</span>
            <span className="text-muted-foreground">· 112 Google reviews</span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((r) => (
            <figure
              key={r.name}
              className="bg-card border border-border rounded-lg p-8 shadow-soft hover:shadow-elegant transition-all duration-500 relative"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-accent/20" />
              <div className="flex gap-1 text-gold mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <blockquote className="text-foreground/85 leading-relaxed mb-6 italic">
                "{r.text}"
              </blockquote>
              <figcaption>
                <div className="font-serif text-lg text-foreground">{r.name}</div>
                <div className="text-sm text-muted-foreground">{r.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};
