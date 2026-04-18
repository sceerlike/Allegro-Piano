import grandPiano from "@/assets/grand-piano.jpg";

export const About = () => {
  return (
    <section id="about" className="py-24 md:py-32 bg-ebony text-ivory relative overflow-hidden">
      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-block text-xs uppercase tracking-[0.25em] text-gold font-medium mb-4">
              Our Story
            </span>
            <h2 className="font-serif text-4xl md:text-5xl mb-8 leading-tight">
              A passion for pianos, <br />
              <span className="text-gradient-gold italic">a legacy of trust.</span>
            </h2>
            <div className="space-y-5 text-ivory/80 text-lg leading-relaxed">
              <p>
                Allegro Piano was founded with a simple belief: every musician deserves an
                instrument that inspires them. From beginners taking their first lessons to
                seasoned performers preparing for the concert stage, we are devoted to matching
                each player with the perfect piano.
              </p>
              <p>
                Located in the heart of ITC BSD City, our showroom welcomes families,
                educators, and professionals to experience our hand-selected collection — and
                to receive guidance from a team that lives and breathes music.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-8 mt-12 pt-10 border-t border-ivory/15">
              <div>
                <div className="font-serif text-4xl text-gold">112+</div>
                <div className="text-xs uppercase tracking-wider text-ivory/60 mt-2">5-star reviews</div>
              </div>
              <div>
                <div className="font-serif text-4xl text-gold">4.9</div>
                <div className="text-xs uppercase tracking-wider text-ivory/60 mt-2">Google rating</div>
              </div>
              <div>
                <div className="font-serif text-4xl text-gold">All</div>
                <div className="text-xs uppercase tracking-wider text-ivory/60 mt-2">Skill levels</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-gold opacity-20 blur-2xl rounded-lg" />
            <img
              src={grandPiano}
              alt="Close-up of grand piano keys at Allegro Piano showroom"
              width={1024}
              height={1024}
              loading="lazy"
              className="relative rounded-lg shadow-elegant w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
