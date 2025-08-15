import { useState } from "react";
import { ArrowLeft, Heart, Share2, Star, Plus, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import ProductCard from "@/components/ui/product-card";
import { useCart } from "@/contexts/CartContext";
import productsImage from "@/assets/products-showcase.jpg";

interface Product {
  id: string;
  title: string;
  price: string;
  originalPrice?: string;
  image: string;
  category: string;
  description: string;
  rating: number;
  reviews: number;
  isPopular?: boolean;
}

interface ProductDetailsPageProps {
  product: Product;
  onBack: () => void;
}

const ProductDetailsPage = ({ product, onBack }: ProductDetailsPageProps) => {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);

  const relatedProducts = [
    {
      title: "Royal Canin Cat Food",
      price: "₹2,199",
      originalPrice: "₹2,499",
      image: productsImage,
      category: "Cat Food",
    },
    {
      title: "Whiskas Cat Food",
      price: "₹599",
      originalPrice: "₹699",
      image: productsImage,
      category: "Cat Food",
    },
    {
      title: "Chew Sticks Premium",
      price: "₹599",
      originalPrice: "₹799",
      image: productsImage,
      category: "Treats",
    },
  ];

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
        category: product.category,
      });
    }
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-card/95 backdrop-blur border-b border-border">
        <div className="flex items-center justify-between p-4">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft size={20} />
          </Button>
          <div className="flex items-center space-x-2">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => setIsFavorite(!isFavorite)}
            >
              <Heart size={20} className={isFavorite ? "fill-primary text-primary" : ""} />
            </Button>
            <Button variant="ghost" size="icon">
              <Share2 size={20} />
            </Button>
          </div>
        </div>
      </div>

      {/* Product Image */}
      <div className="relative">
        <img 
          src={product.image} 
          alt={product.title}
          className="w-full h-80 object-cover"
        />
        {product.isPopular && (
          <Badge className="absolute top-4 left-4 bg-secondary text-secondary-foreground">
            Popular
          </Badge>
        )}
      </div>

      {/* Product Info */}
      <div className="p-6 space-y-6">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Badge variant="secondary">{product.category}</Badge>
            <div className="flex items-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  size={16} 
                  className={i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"} 
                />
              ))}
              <span className="text-sm text-muted-foreground ml-2">
                {product.rating} ({product.reviews} reviews)
              </span>
            </div>
          </div>
          
          <h1 className="text-2xl font-bold text-foreground">{product.title}</h1>
          
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-primary">{product.price}</span>
            {product.originalPrice && (
              <>
                <span className="text-lg text-muted-foreground line-through">
                  {product.originalPrice}
                </span>
                <Badge variant="destructive" className="text-xs">
                  {Math.round((1 - parseFloat(product.price.replace(/[^\d.]/g, '')) / parseFloat(product.originalPrice.replace(/[^\d.]/g, ''))) * 100)}% OFF
                </Badge>
              </>
            )}
          </div>
        </div>

        {/* Description */}
        <div className="space-y-3">
          <h3 className="font-semibold text-foreground">Description</h3>
          <p className="text-muted-foreground leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Quantity Selector */}
        <div className="space-y-3">
          <h3 className="font-semibold text-foreground">Quantity</h3>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 border border-border rounded-lg p-1">
              <Button 
                variant="ghost" 
                size="icon" 
                className="h-8 w-8"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={quantity <= 1}
              >
                <Minus size={16} />
              </Button>
              <span className="min-w-[2rem] text-center font-medium">{quantity}</span>
              <Button 
                variant="ghost" 
                size="icon" 
                className="h-8 w-8"
                onClick={() => setQuantity(quantity + 1)}
              >
                <Plus size={16} />
              </Button>
            </div>
            <span className="text-sm text-muted-foreground">
              Total: ₹{(parseFloat(product.price.replace(/[^\d.]/g, '')) * quantity).toLocaleString()}
            </span>
          </div>
        </div>

        {/* Add to Cart Button */}
        <Button 
          className="w-full h-12 text-lg font-semibold"
          onClick={handleAddToCart}
        >
          Add {quantity} to Cart
        </Button>
      </div>

      {/* Related Products */}
      <div className="p-6 border-t border-border">
        <h3 className="text-lg font-bold mb-4">Related Products</h3>
        <div className="grid grid-cols-2 gap-4">
          {relatedProducts.map((relatedProduct, index) => (
            <ProductCard
              key={index}
              title={relatedProduct.title}
              price={relatedProduct.price}
              originalPrice={relatedProduct.originalPrice}
              image={relatedProduct.image}
              category={relatedProduct.category}
              onAddToCart={() => addToCart({
                id: `related-${index}`,
                title: relatedProduct.title,
                price: relatedProduct.price,
                image: relatedProduct.image,
                category: relatedProduct.category,
              })}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsPage;