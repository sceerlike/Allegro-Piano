import { MapPin, Phone, Clock, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Visit = () => {
  return (
    <section id="visit" className="py-24 md:py-32 bg-background">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-stretch">
          <div className="flex flex-col justify-center">
            <span className="inline-block text-xs uppercase tracking-[0.25em] text-accent font-medium mb-4">
              Visit Us
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-8 key-accent">
              Come hear the difference
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-10">
              Step inside our showroom at ITC BSD City. Play any instrument in our collection,
              meet our team, and find the piano that speaks to you.
            </p>

            <ul className="space-y-6">
              <li className="flex gap-4">
                <div className="w-11 h-11 rounded-md bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <div className="font-medium text-foreground mb-1">Showroom Address</div>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    RUKO ITC BSD Blok R No. 8 & 9<br />
                    Jl. Pahlawan Seribu, Lengkong Wetan<br />
                    Kec. Serpong, Tangerang Selatan, Banten 15322
                  </p>
                </div>
              </li>

              <li className="flex gap-4">
                <div className="w-11 h-11 rounded-md bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <div className="font-medium text-foreground mb-1">Call or WhatsApp</div>
                  <a href="tel:+6281219286888" className="text-muted-foreground hover:text-accent transition-colors">
                    0812-1928-6888
                  </a>
                </div>
              </li>

              <li className="flex gap-4">
                <div className="w-11 h-11 rounded-md bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <div className="font-medium text-foreground mb-1">Opening Hours</div>
                  <p className="text-muted-foreground text-sm">Mon – Sun · 9:00 AM – 6:00 PM</p>
                </div>
              </li>

              <li className="flex gap-4">
                <div className="w-11 h-11 rounded-md bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Globe className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <div className="font-medium text-foreground mb-1">Website</div>
                  <a href="https://allegropiano.online" className="text-muted-foreground hover:text-accent transition-colors">
                    allegropiano.online
                  </a>
                </div>
              </li>
            </ul>

            <div className="flex flex-wrap gap-3 mt-10">
              <a href="https://www.google.com/maps/search/?api=1&query=Allegro+Piano+ITC+BSD" target="_blank" rel="noopener noreferrer">
                <Button variant="brand" size="lg">
                  <MapPin className="w-4 h-4" /> Get Directions
                </Button>
              </a>
              <a href="tel:+6281219286888">
                <Button variant="brandOutline" size="lg">
                  <Phone className="w-4 h-4" /> Call Now
                </Button>
              </a>
            </div>
          </div>

          <div className="rounded-lg overflow-hidden shadow-elegant border border-border min-h-[480px] bg-muted">
            <iframe
              title="Allegro Piano location on Google Maps"
              src="https://www.google.com/maps?q=Ruko+ITC+BSD+Blok+R+No+8+Jl+Pahlawan+Seribu+Lengkong+Wetan+Serpong+Tangerang+Selatan&output=embed"
              width="100%"
              height="100%"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[480px] border-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
