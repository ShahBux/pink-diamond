import Layout from "@/components/Layout";
import { motion } from "framer-motion";
import { getImage } from "@/lib/images";
import { blogPosts } from "@/lib/data";
import { Calendar, ArrowRight, Tag } from "lucide-react";
import { Link } from "react-router-dom";
import SectionTitle from "@/components/SectionTitle";

const Blog = () => {
  return (
    <Layout>
      {/* Banner */}
      <section className="bg-hero-gradient py-12">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">Our Blog</h1>
            <p className="text-muted-foreground">Home / Blog</p>
          </motion.div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...blogPosts, ...blogPosts].map((post, i) => (
              <motion.article
                key={`${post.id}-${i}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 3) * 0.1 }}
                className="bg-card rounded-xl overflow-hidden shadow-card hover:shadow-pink transition-all duration-300 group"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={getImage(post.image)}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{post.date}</span>
                    <span className="flex items-center gap-1"><Tag className="w-3 h-3" />{post.category}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold mb-2 group-hover:text-primary transition">{post.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{post.excerpt}</p>
                  <Link
                    to="/blog"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:gap-2 transition-all"
                  >
                    Read More <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Blog;
