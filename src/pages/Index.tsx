import Layout from "@/components/Layout";
import { motion } from "framer-motion";
import { ArrowRight, Star, ShoppingBag, Quote } from "lucide-react";
import { Link } from "react-router-dom";
import { getImage } from "@/lib/images";
import { products, categories, bestSellers, testimonials } from "@/lib/data";
import ProductCard from "@/components/ProductCard";
import SectionTitle from "@/components/SectionTitle";
import { useState, useEffect } from "react";

const HeroSection = () => (
  <section className="relative bg-hero-gradient overflow-hidden">
    <div className="container mx-auto px-4 py-12 md:py-20 flex flex-col md:flex-row items-center gap-8">
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
        className="flex-1 relative"
      >
        <div className="relative">
          <img src={getImage("heroBanner")} alt="Pink Diamond Fashion" className="rounded-2xl shadow-pink max-h-[500px] w-full object-cover" />
          <div className="absolute bottom-6 left-6 bg-primary text-primary-foreground px-5 py-3 rounded-xl font-display font-bold text-lg">
            Upto 50% Off
          </div>
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="flex-1 text-center md:text-left"
      >
        <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
          Pink Diamond<br />Clothing
        </h1>
        <p className="text-muted-foreground max-w-md mb-8 leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.
        </p>
        <Link
          to="/shop"
          className="inline-flex items-center gap-3 bg-foreground text-primary-foreground px-8 py-4 rounded-full font-semibold hover:bg-primary transition-all duration-300 group"
        >
          START EXPLORING
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </Link>
      </motion.div>
    </div>
  </section>
);

const NewArrivals = () => (
  <section className="py-16 bg-background">
    <div className="container mx-auto px-4">
      <SectionTitle title="New Arrival" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.slice(0, 4).map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
          >
            <ProductCard {...p} />
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const FeaturedProducts = () => (
  <section className="py-16 bg-pink-gradient">
    <div className="container mx-auto px-4">
      <SectionTitle title="Featured Products" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((cat, i) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
          >
            <Link to="/shop" className="group block relative rounded-xl overflow-hidden aspect-[3/4]">
              <img src={getImage(cat.image)} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="font-display font-bold text-primary-foreground text-lg mb-2">{cat.name}</h3>
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center group-hover:scale-110 transition">
                  <ArrowRight className="w-5 h-5 text-primary-foreground" />
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const DealOfTheDay = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 15, hours: 10, minutes: 57, seconds: 52 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { days, hours, minutes, seconds } = prev;
        seconds--;
        if (seconds < 0) { seconds = 59; minutes--; }
        if (minutes < 0) { minutes = 59; hours--; }
        if (hours < 0) { hours = 23; days--; }
        if (days < 0) days = 0;
        return { days, hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <SectionTitle title="Deals Hot Of The Day" />
        <div className="flex flex-col md:flex-row items-center gap-10 bg-card rounded-2xl p-6 md:p-10 shadow-card">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1"
          >
            <h3 className="font-display text-2xl md:text-3xl font-bold mb-3">Backless Square Neck Mini Knit Dress</h3>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-lg text-muted-foreground line-through">$40.00</span>
              <span className="text-2xl font-bold text-primary">$25.00</span>
            </div>
            <div className="mb-4">
              <p className="text-sm text-muted-foreground mb-2">Offer Ends In:</p>
              <div className="flex gap-3">
                {[
                  { val: timeLeft.days, label: "Days" },
                  { val: timeLeft.hours, label: "Hrs" },
                  { val: timeLeft.minutes, label: "Min" },
                  { val: timeLeft.seconds, label: "Sec" },
                ].map(({ val, label }) => (
                  <div key={label} className="bg-secondary rounded-lg px-3 py-2 text-center min-w-[50px]">
                    <p className="text-lg font-bold">{String(val).padStart(2, "0")}</p>
                    <p className="text-[10px] text-muted-foreground uppercase">{label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-1 mb-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className={`w-4 h-4 ${i < 4 ? "fill-primary text-primary" : "text-border"}`} />
              ))}
              <span className="text-xs text-muted-foreground ml-1">(3 Reviews)</span>
            </div>
            <div className="mb-6">
              <p className="text-sm font-medium mb-2">Sizes:</p>
              <div className="flex gap-2">
                {["S", "M", "L", "XL"].map((s) => (
                  <button key={s} className="border border-border rounded-md px-3 py-1.5 text-xs font-medium hover:border-primary hover:text-primary transition">
                    {s}
                  </button>
                ))}
              </div>
            </div>
            <button className="bg-foreground text-primary-foreground px-6 py-3 rounded-full font-semibold hover:bg-primary transition flex items-center gap-2">
              <ShoppingBag className="w-4 h-4" /> Add To Cart
            </button>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 max-w-md"
          >
            <img src={getImage("dealProduct")} alt="Deal of the day" className="rounded-xl shadow-pink w-full" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const BestSellers = () => (
  <section className="py-16 bg-pink-gradient">
    <div className="container mx-auto px-4">
      <SectionTitle title="Top 20 Best Sellers" />
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {bestSellers.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
          >
            <Link to="/shop" className="group block bg-card rounded-xl overflow-hidden shadow-card hover:shadow-pink transition-all duration-300">
              <div className="aspect-square overflow-hidden">
                <img src={getImage(item.image)} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-3 text-center">
                <p className="text-[10px] text-muted-foreground uppercase">{item.category}</p>
                <p className="text-xs font-semibold">{item.name}</p>
                <div className="flex justify-center gap-0.5 my-1">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} className="w-2.5 h-2.5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-sm font-bold text-primary">${item.price.toFixed(2)}</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const PromoSection = () => (
  <section className="relative overflow-hidden">
    <img src={getImage("promoBanner")} alt="Sale" className="w-full h-[400px] md:h-[500px] object-cover" />
    <div className="absolute inset-0 bg-gradient-to-r from-foreground/60 to-transparent flex items-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="container mx-auto px-4"
      >
        <p className="font-display text-primary-foreground text-lg mb-2">Elevate Your Style Game!!</p>
        <h2 className="font-display text-5xl md:text-7xl font-bold text-primary-foreground mb-2">50% off !!</h2>
        <p className="text-primary-foreground/80 text-sm mb-1">Everything Is On Sale!!</p>
        <p className="text-primary-foreground/70 text-sm max-w-md mb-6">
          HEY LADIES!! DONT MISS OUT ON OUR 50% OFF SALE!! SHOP NOW & GET 50% OFF YOUR ENTIRE ORDER!!
        </p>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full font-semibold hover:opacity-90 transition"
        >
          Explore Now <ArrowRight className="w-4 h-4" />
        </Link>
      </motion.div>
    </div>
  </section>
);

const Testimonials = () => (
  <section className="py-16 bg-background">
    <div className="container mx-auto px-4">
      <SectionTitle title="Our Happy Customers" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-card rounded-xl p-6 shadow-card hover:shadow-pink transition-all duration-300"
          >
            <Quote className="w-8 h-8 text-primary/30 mb-3" />
            <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{t.text}</p>
            <div className="flex items-center gap-1 mb-3">
              {Array.from({ length: 5 }).map((_, j) => (
                <Star key={j} className="w-3 h-3 fill-primary text-primary" />
              ))}
            </div>
            <h4 className="font-display font-semibold text-sm">{t.name}</h4>
            <p className="text-xs text-muted-foreground">{t.role}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <NewArrivals />
      <FeaturedProducts />
      <DealOfTheDay />
      <BestSellers />
      <PromoSection />
      <Testimonials />
    </Layout>
  );
};

export default Index;
