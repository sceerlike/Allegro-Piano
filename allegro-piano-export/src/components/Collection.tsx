import grandPiano from "@/assets/grand-piano.jpg";
import uprightPiano from "@/assets/upright-piano.jpg";
import digitalPiano from "@/assets/digital-piano.jpg";

const items = [
  {
    img: grandPiano,
    title: "Grand Pianos",
    desc: "Concert-grade instruments crafted for resonance, depth, and timeless presence.",
  },
  {
    img: uprightPiano,
    title: "Upright Pianos",
    desc: "Refined acoustic pianos that bring warmth and tradition into any home.",
  },
  {
    img: digitalPiano,
    title: "Digital Pianos",
    desc: "Modern instruments with weighted keys and authentic sound — perfect for today's musicians.",
  },
];

export const Collection = () => {
  return (
    <section id="collection" className="py-24 md:py-32 bg-gradient-warm">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <span className="inline-block text-xs uppercase tracking-[0.25em] text-accent font-medium mb-4">
            Our Collection
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-5 key-accent key-accent-center">
            Instruments worthy of your music
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed mt-8">
            From grand concert pianos to refined home uprights and modern digital instruments — every piece in our collection is chosen with care.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {items.map((it) => (
            <article
              key={it.title}
              className="group bg-card rounded-lg overflow-hidden shadow-soft hover:shadow-elegant transition-all duration-500 border border-border"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={it.img}
                  alt={`${it.title} available at Allegro Piano BSD`}
                  width={1024}
                  height={768}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-7">
                <h3 className="font-serif text-2xl text-foreground mb-2">{it.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{it.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
