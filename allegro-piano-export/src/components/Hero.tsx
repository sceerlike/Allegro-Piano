import heroPiano from "@/assets/hero-piano.jpg";
import { Button } from "@/components/ui/button";
import { MapPin, Star, ArrowRight } from "lucide-react";

export const Hero = () => {
  return (
    <section id="top" className="relative min-h-screen flex items-center overflow-hidden">
      <img
        src={heroPiano}
        alt="Grand piano in Allegro Piano showroom at ITC BSD City"
        width={1920}
        height={1080}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div
        className="absolute inset-0"
        style={{ background: "var(--gradient-hero-overlay)" }}
      />

      <div className="container relative z-10 py-32">
        <div className="max-w-3xl text-ivory fade-in-up">
          <div className="flex items-center gap-3 mb-6">
            <div className="flex items-center gap-1 text-gold">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <span className="text-sm text-ivory/80">4.9 · 112 Google reviews</span>
          </div>

          <h1 className="font-serif text-5xl md:text-7xl leading-[1.05] mb-6 tracking-tight">
            Where every key tells a <span className="text-gradient-gold italic">story.</span>
          </h1>

          <p className="text-lg md:text-xl text-ivory/85 max-w-2xl mb-10 leading-relaxed">
            Allegro Piano is BSD's trusted destination for fine acoustic, grand, upright and
            digital pianos — curated for musicians, families, and concert halls across Indonesia.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#collection">
              <Button variant="hero" size="xl" className="group">
                Explore the Collection
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </a>
            <a href="#visit">
              <Button variant="heroGhost" size="xl">
                <MapPin className="w-5 h-5" /> Visit Our Showroom
              </Button>
            </a>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-6 max-w-xl pt-8 border-t border-ivory/15">
            {[
              { v: "15+", l: "Years of trust" },
              { v: "500+", l: "Pianos delivered" },
              { v: "4.9★", l: "Customer rating" },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-serif text-3xl text-gold">{s.v}</div>
                <div className="text-xs uppercase tracking-wider text-ivory/70 mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
