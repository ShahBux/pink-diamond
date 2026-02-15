import { Star } from "lucide-react";
import { getImage } from "@/lib/images";
import { Link } from "react-router-dom";

interface ProductCardProps {
  id: number;
  name: string;
  desc: string;
  price: number;
  salePrice: number;
  rating: number;
  image: string;
}

const ProductCard = ({ id, name, desc, price, salePrice, rating, image }: ProductCardProps) => {
  return (
    <Link to={`/shop`} className="group block">
      <div className="bg-card rounded-xl overflow-hidden shadow-card hover:shadow-pink transition-all duration-300 hover:-translate-y-1">
        <div className="aspect-[3/4] overflow-hidden bg-secondary">
          <img
            src={getImage(image)}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
        <div className="p-4">
          <div className="flex items-center gap-1 mb-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className={`w-3.5 h-3.5 ${i < Math.floor(rating) ? "fill-primary text-primary" : "text-border"}`} />
            ))}
            <span className="text-xs text-muted-foreground ml-1">{rating}</span>
          </div>
          <h3 className="font-display font-semibold text-sm mb-1 group-hover:text-primary transition">{name}</h3>
          <p className="text-xs text-muted-foreground mb-2">{desc}</p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground line-through">${price.toFixed(2)}</span>
              <span className="text-sm font-bold text-primary">${salePrice.toFixed(2)}</span>
            </div>
            <button className="bg-foreground text-primary-foreground text-xs px-3 py-1.5 rounded-full hover:bg-primary transition font-medium">
              Add To Cart
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
