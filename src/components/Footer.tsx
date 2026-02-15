import { Link } from "react-router-dom";
import { Diamond, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Diamond className="w-7 h-7 text-primary" strokeWidth={1.5} />
              <span className="font-display text-xl font-bold">Pink Diamond</span>
            </div>
            <p className="text-sm opacity-70 leading-relaxed mb-4">
              Your destination for trendy and stylish clothing. Discover the latest fashion trends and elevate your wardrobe.
            </p>
            <div className="flex gap-3">
              {["Facebook", "Instagram", "Twitter", "Pinterest"].map((s) => (
                <a key={s} href="#" className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold hover:bg-primary transition">
                  {s[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-sm opacity-70">
              {["/", "/about", "/shop", "/blog", "/contact"].map((path, i) => (
                <li key={path}>
                  <Link to={path} className="hover:text-primary transition">
                    {["Home", "About Us", "Shop", "Blog", "Contact Us"][i]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-4">Categories</h4>
            <ul className="space-y-2.5 text-sm opacity-70">
              {["Dresses", "Shoes & Heels", "Hoodies", "Sweaters", "Clubwear"].map((c) => (
                <li key={c}>
                  <Link to="/shop" className="hover:text-primary transition">{c}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-3 text-sm opacity-70">
              <li className="flex items-center gap-2"><MapPin className="w-4 h-4 text-primary shrink-0" /> 123 Fashion St, New York, NY</li>
              <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-primary shrink-0" /> 123-456-7890</li>
              <li className="flex items-center gap-2"><Mail className="w-4 h-4 text-primary shrink-0" /> info@pinkdiamond.com</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <div className="container mx-auto px-4 py-5 text-center text-sm opacity-50">
          © 2026 Pink Diamond Clothing. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
