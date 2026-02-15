import { motion } from "framer-motion";

const SectionTitle = ({ title, className = "" }: { title: string; className?: string }) => (
  <motion.h2
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    className={`font-display text-3xl md:text-4xl font-bold text-center mb-10 ${className}`}
  >
    {title}
  </motion.h2>
);

export default SectionTitle;
