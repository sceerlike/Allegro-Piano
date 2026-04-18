import { Store, Package, Truck, Wrench, Music, Award } from "lucide-react";

const services = [
  { icon: Store, title: "In-Store Shopping", desc: "Experience and play every instrument in our spacious BSD showroom." },
  { icon: Package, title: "In-Store Pickup", desc: "Reserve online, collect at your convenience from our Serpong location." },
  { icon: Truck, title: "Home Delivery", desc: "Safe, professional delivery and white-glove placement across Jabodetabek." },
  { icon: Wrench, title: "Tuning & Service", desc: "Expert tuning, regulation, and restoration by certified piano technicians." },
  { icon: Music, title: "Trade-In Program", desc: "Upgrade your instrument with fair valuations on your current piano." },
  { icon: Award, title: "Trusted Brands", desc: "Authorized dealer of leading acoustic and digital piano manufacturers." },
];

export const Services = () => {
  return (
    <section id="services" className="py-24 md:py-32 bg-background">
      <div className="container">
        <div className="max-w-2xl mb-16">
          <span className="inline-block text-xs uppercase tracking-[0.25em] text-accent font-medium mb-4">
            What We Offer
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground key-accent">
            Beyond the sale — a lifetime of service
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border rounded-lg overflow-hidden border border-border">
          {services.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="bg-card p-8 hover:bg-secondary transition-colors duration-300"
            >
              <div className="w-12 h-12 rounded-md bg-accent/10 flex items-center justify-center mb-5">
                <Icon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-serif text-xl text-foreground mb-2">{title}</h3>
              <p className="text-muted-foreground leading-relaxed text-sm">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
