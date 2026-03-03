import { Link } from 'react-router-dom';
import { Instagram, Twitter, Facebook, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-charcoal border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <h3 className="font-serif text-2xl tracking-[0.3em] text-pearl mb-6">
              XLUSIVE
            </h3>
            <p className="text-pearl/60 text-sm leading-relaxed mb-6">
              Curating the finest luxury fashion for the discerning few. 
              Where elegance meets exclusivity.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-pearl/60 hover:border-champagne hover:text-champagne transition-colors"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-pearl/60 hover:border-champagne hover:text-champagne transition-colors"
              >
                <Twitter size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-pearl/60 hover:border-champagne hover:text-champagne transition-colors"
              >
                <Facebook size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm tracking-[0.2em] text-pearl mb-6 uppercase">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {['New Arrivals', 'Collections', 'Bridal', 'Evening Wear', 'Cocktail'].map((item) => (
                <li key={item}>
                  <Link
                    to="/products"
                    className="text-pearl/60 hover:text-champagne transition-colors text-sm"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h4 className="text-sm tracking-[0.2em] text-pearl mb-6 uppercase">
              Customer Care
            </h4>
            <ul className="space-y-3">
              {['Contact Us', 'Shipping & Returns', 'Size Guide', 'Care Instructions', 'FAQ'].map((item) => (
                <li key={item}>
                  <Link
                    to="#"
                    className="text-pearl/60 hover:text-champagne transition-colors text-sm"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm tracking-[0.2em] text-pearl mb-6 uppercase">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-pearl/60 text-sm">
                <MapPin size={18} className="flex-shrink-0 mt-0.5" />
                <span>123 Fashion Avenue<br />New York, NY 10001</span>
              </li>
              <li className="flex items-center gap-3 text-pearl/60 text-sm">
                <Phone size={18} />
                <span>+1 (212) 555-0123</span>
              </li>
              <li className="flex items-center gap-3 text-pearl/60 text-sm">
                <Mail size={18} />
                <span>concierge@xlusive.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-pearl/40 text-xs">
            © 2024 XLUSIVE. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to="#" className="text-pearl/40 text-xs hover:text-pearl/60 transition-colors">
              Privacy Policy
            </Link>
            <Link to="#" className="text-pearl/40 text-xs hover:text-pearl/60 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

