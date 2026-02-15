import Layout from "@/components/Layout";
import { motion } from "framer-motion";
import { products } from "@/lib/data";
import ProductCard from "@/components/ProductCard";
import SectionTitle from "@/components/SectionTitle";
import { useState } from "react";
import { SlidersHorizontal, Grid3X3, LayoutList } from "lucide-react";

const allProducts = [...products, ...products.map((p, i) => ({ ...p, id: p.id + 100 + i }))];
const filterCategories = ["All", "Dresses", "Shoes", "Hoodies", "Sweaters", "Party Wear"];

const Shop = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [gridView, setGridView] = useState(true);

  return (
    <Layout>
      {/* Banner */}
      <section className="bg-hero-gradient py-12">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">Shop Collection</h1>
            <p className="text-muted-foreground">Home / Shop</p>
          </motion.div>
        </div>
      </section>

      {/* Filters & Products */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          {/* Filter bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="flex flex-wrap gap-2">
              {filterCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                    activeFilter === cat
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground hover:bg-primary/10"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => setGridView(true)} className={`p-2 rounded ${gridView ? "text-primary" : "text-muted-foreground"}`}>
                <Grid3X3 className="w-5 h-5" />
              </button>
              <button onClick={() => setGridView(false)} className={`p-2 rounded ${!gridView ? "text-primary" : "text-muted-foreground"}`}>
                <LayoutList className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-1 text-sm text-muted-foreground ml-2">
                <SlidersHorizontal className="w-4 h-4" />
                <span>Showing {allProducts.length} products</span>
              </div>
            </div>
          </div>

          {/* Products grid */}
          <div className={gridView ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" : "flex flex-col gap-4"}>
            {allProducts.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 8) * 0.05 }}
              >
                <ProductCard {...p} />
              </motion.div>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center gap-2 mt-12">
            {[1, 2, 3, 4, 5].map((num) => (
              <button
                key={num}
                className={`w-10 h-10 rounded-full text-sm font-medium transition ${
                  num === 1
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-primary/10"
                }`}
              >
                {num}
              </button>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Shop;
