import product1 from "@/assets/product1.jpg";
import product2 from "@/assets/product2.jpg";
import product3 from "@/assets/product3.jpg";
import product4 from "@/assets/product4.jpg";
import featured1 from "@/assets/featured1.jpg";
import featured2 from "@/assets/featured2.jpg";
import featured3 from "@/assets/featured3.jpg";
import featured4 from "@/assets/featured4.jpg";
import seller1 from "@/assets/seller1.jpg";
import seller2 from "@/assets/seller2.jpg";
import blog1 from "@/assets/blog1.jpg";
import blog2 from "@/assets/blog2.jpg";
import blog3 from "@/assets/blog3.jpg";
import heroBanner from "@/assets/hero-banner.jpg";
import promoBanner from "@/assets/promo-banner.jpg";
import dealProduct from "@/assets/deal-product.jpg";
import aboutHero from "@/assets/about-hero.jpg";

const images: Record<string, string> = {
  product1, product2, product3, product4,
  featured1, featured2, featured3, featured4,
  seller1, seller2,
  blog1, blog2, blog3,
  heroBanner, promoBanner, dealProduct, aboutHero,
};

export const getImage = (key: string): string => images[key] || "";
export default images;
