import { Phone, MapPin, Globe } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-ebony text-ivory/80 py-16">
      <div className="container">
        <div className="grid md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="font-serif text-2xl mb-4">
              Allegro<span className="text-gradient-gold"> Piano</span>
            </div>
            <p className="text-ivory/60 leading-relaxed max-w-md">
              BSD's trusted destination for fine acoustic, grand, upright and digital pianos.
              Serving musicians across Tangerang and Jakarta with passion and expertise.
            </p>
          </div>

          <div>
            <h4 className="font-serif text-ivory text-lg mb-4">Explore</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#collection" className="hover:text-gold transition-colors">Collection</a></li>
              <li><a href="#services" className="hover:text-gold transition-colors">Services</a></li>
              <li><a href="#about" className="hover:text-gold transition-colors">About</a></li>
              <li><a href="#reviews" className="hover:text-gold transition-colors">Reviews</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-ivory text-lg mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-2"><Phone className="w-4 h-4 text-gold mt-0.5 flex-shrink-0" /><a href="tel:+6281219286888" className="hover:text-gold">0812-1928-6888</a></li>
              <li className="flex gap-2"><Globe className="w-4 h-4 text-gold mt-0.5 flex-shrink-0" /><span>allegropiano.online</span></li>
              <li className="flex gap-2"><MapPin className="w-4 h-4 text-gold mt-0.5 flex-shrink-0" /><span>ITC BSD City, Serpong, Tangerang Selatan</span></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-ivory/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-ivory/50">
          <p>© {new Date().getFullYear()} Allegro Piano. All rights reserved.</p>
          <p>Crafted with passion for music lovers in Indonesia.</p>
        </div>
      </div>
    </footer>
  );
};
