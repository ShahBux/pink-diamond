import { Link, useLocation } from "react-router-dom";
import { Search, Heart, ShoppingCart, User, Phone, Menu, X, Diamond } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/shop", label: "Shop" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact Us" },
];

const Header = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-md border-b border-border">
      {/* Top bar */}
      <div className="container mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <Diamond className="w-8 h-8 text-primary" strokeWidth={1.5} />
          <span className="font-display text-xl font-bold tracking-tight">
            Pink Diamond
          </span>
        </Link>

        {/* Search */}
        <div className="hidden md:flex flex-1 max-w-lg mx-8">
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Search For products"
              className="w-full px-4 py-2.5 pl-10 rounded-full bg-secondary border border-border text-sm font-body focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <button className="absolute right-1 top-1/2 -translate-y-1/2 bg-primary text-primary-foreground p-2 rounded-full hover:opacity-90 transition">
              <Search className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-4">
          <Link to="/shop" className="hidden sm:flex items-center gap-1.5 text-sm hover:text-primary transition">
            <User className="w-5 h-5" />
            <div className="hidden lg:block text-left">
              <p className="text-xs text-muted-foreground leading-tight">Hello, Sign In</p>
              <p className="text-xs font-semibold leading-tight">Join For Free</p>
            </div>
          </Link>
          <Link to="/shop" className="relative hidden sm:block hover:text-primary transition">
            <Heart className="w-5 h-5" />
            <span className="absolute -top-1.5 -right-1.5 bg-primary text-primary-foreground text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">3</span>
          </Link>
          <Link to="/shop" className="relative hover:text-primary transition">
            <ShoppingCart className="w-5 h-5" />
            <span className="text-xs font-semibold ml-1 hidden sm:inline">Cart</span>
          </Link>
          <button className="md:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="hidden md:block border-t border-border">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center gap-8 py-3">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-medium transition hover:text-primary ${
                  location.pathname === link.to ? "text-primary" : "text-foreground"
                }`}
              >
                {link.label.toUpperCase()}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-primary" />
              <span>123-456-7890</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile nav */}
      {mobileOpen && (
        <nav className="md:hidden border-t border-border bg-card">
          <div className="px-4 py-4 flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className={`text-sm font-medium py-2 transition ${
                  location.pathname === link.to ? "text-primary" : "text-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
