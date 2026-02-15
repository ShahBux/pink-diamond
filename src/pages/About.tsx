import Layout from "@/components/Layout";
import { motion } from "framer-motion";
import { getImage } from "@/lib/images";
import { Heart, Users, Award, Truck } from "lucide-react";

const stats = [
  { icon: Heart, value: "10K+", label: "Happy Customers" },
  { icon: Users, value: "500+", label: "Team Members" },
  { icon: Award, value: "50+", label: "Awards Won" },
  { icon: Truck, value: "100+", label: "Countries Served" },
];

const About = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative h-[400px] overflow-hidden">
        <img src={getImage("aboutHero")} alt="About Us" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-foreground/40 flex items-center justify-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
            <h1 className="font-display text-4xl md:text-6xl font-bold text-primary-foreground mb-4">About Us</h1>
            <p className="text-primary-foreground/80">Home / About Us</p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">Our Story</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Pink Diamond Clothing was founded with a vision to bring affordable, trendy fashion to women everywhere. 
                Our journey started in a small studio, and today we serve customers across the globe with our curated collections 
                that blend style, comfort, and elegance.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We believe every woman deserves to feel confident and beautiful. That's why we carefully select each piece 
                in our collection, ensuring the highest quality fabrics, perfect fits, and the latest fashion trends.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-pink-gradient">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <stat.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-display text-3xl font-bold mb-1">{stat.value}</h3>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="font-display text-3xl font-bold mb-6">Our Mission</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                To empower women through fashion by providing high-quality, stylish clothing at accessible prices. 
                We strive to make every woman feel like a diamond.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Sustainability is at the heart of what we do. We work with ethical manufacturers and use 
                eco-friendly materials wherever possible.
              </p>
              <ul className="space-y-2">
                {["Premium Quality Fabrics", "Ethically Sourced Materials", "Inclusive Size Range", "Fast & Free Shipping"].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <img src={getImage("featured2")} alt="Our mission" className="rounded-2xl shadow-pink" />
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
