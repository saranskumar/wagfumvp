import { useState } from "react";
import { Filter } from "lucide-react";
import MobileHeader from "../ui/mobile-header";
import ProductCard from "../ui/product-card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { useCart } from "@/contexts/CartContext";
import ComingSoonDialog from "../ui/coming-soon-dialog";
import productsImage from "@/assets/products-showcase.jpg";

interface ShopPageProps {
  onShowProductDetails: (product: any) => void;
  onCheckout: () => void;
}

const ShopPage = ({ onShowProductDetails, onCheckout }: ShopPageProps) => {
  const { addToCart } = useCart();
  const [activeCategory, setActiveCategory] = useState("All");
  const [comingSoonDialog, setComingSoonDialog] = useState<{
    isOpen: boolean;
    feature: string;
    description: string;
  }>({
    isOpen: false,
    feature: "",
    description: "",
  });

  const showComingSoon = (feature: string, description: string) => {
    setComingSoonDialog({
      isOpen: true,
      feature,
      description,
    });
  };
  
  const categories = ["All", "Cat Food", "Dog Food", "Treats", "Toys", "Health"];
  
  const products = [
    {
      id: "pedigree-adult",
      title: "Pedigree Adult Dog Food",
      price: "₹1,299",
      originalPrice: "₹1,599",
      image: productsImage,
      category: "Dog Food",
      isPopular: true,
      description: "Complete and balanced nutrition for adult dogs with real chicken, rice, and vegetables. Enriched with vitamins and minerals for optimal health and vitality.",
      rating: 4.5,
      reviews: 2847,
    },
    {
      id: "pedigree-puppy",
      title: "Pedigree Puppy Food",
      price: "₹999",
      originalPrice: "₹1,199",
      image: productsImage,
      category: "Dog Food",
      description: "Specially formulated for growing puppies with DHA for brain development and calcium for strong bones and teeth.",
      rating: 4.3,
      reviews: 1923,
    },
    {
      id: "royal-canin-cat",
      title: "Royal Canin Cat Food",
      price: "₹2,199",
      originalPrice: "₹2,499",
      image: productsImage,
      category: "Cat Food",
      description: "Premium cat food with precise nutrition tailored for adult cats. Supports urinary health and maintains ideal weight.",
      rating: 4.7,
      reviews: 1456,
    },
    {
      id: "whiskas-cat",
      title: "Whiskas Cat Food",
      price: "₹599",
      originalPrice: "₹699",
      image: productsImage,
      category: "Cat Food",
      description: "Delicious and nutritious cat food with real fish, providing complete nutrition for healthy and happy cats.",
      rating: 4.2,
      reviews: 3241,
    },
    {
      id: "chew-sticks",
      title: "Chew Sticks Premium",
      price: "₹599",
      originalPrice: "₹799",
      image: productsImage,
      category: "Treats",
      description: "Natural dental chew sticks that help clean teeth and freshen breath while providing hours of chewing enjoyment.",
      rating: 4.4,
      reviews: 876,
    },
    {
      id: "dental-toys",
      title: "Dental Chew Toys",
      price: "₹899",
      originalPrice: "₹1,099",
      image: productsImage,
      category: "Toys",
      description: "Durable rubber chew toys designed to promote dental health and provide mental stimulation for active dogs.",
      rating: 4.6,
      reviews: 654,
    },
  ];

  const filteredProducts = activeCategory === "All" 
    ? products 
    : products.filter(product => product.category === activeCategory);

  return (
    <div className="min-h-screen bg-background pb-20">
      <MobileHeader title="Shop" showSearch />
      
      {/* Categories */}
      <section className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold">Categories</h3>
          <Button variant="ghost" size="sm">
            <Filter size={16} className="mr-1" />
            Filter
          </Button>
        </div>
        
        <div className="flex space-x-2 overflow-x-auto pb-2">
          {categories.map((category) => (
            <Badge
              key={category}
              variant={activeCategory === category ? "default" : "secondary"}
              className={`cursor-pointer whitespace-nowrap transition-all duration-300 ${
                activeCategory === category 
                  ? "bg-primary text-primary-foreground shadow-primary" 
                  : "hover:bg-primary/10"
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </Badge>
          ))}
        </div>
      </section>

      {/* Products Grid */}
      <section className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold">
            {activeCategory === "All" ? "All Products" : activeCategory}
          </h3>
          <span className="text-sm text-muted-foreground">
            {filteredProducts.length} items
          </span>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          {filteredProducts.map((product, index) => (
            <div key={index} onClick={() => onShowProductDetails(product)}>
              <ProductCard
                title={product.title}
                price={product.price}
                originalPrice={product.originalPrice}
                image={product.image}
                category={product.category}
                isPopular={product.isPopular}
                onAddToCart={() => addToCart({
                  id: product.id,
                  title: product.title,
                  price: product.price,
                  image: product.image,
                  category: product.category,
                })}
              />
            </div>
          ))}
        </div>
        
        {filteredProducts.length === 0 && (
          <div className="text-center py-8">
            <p className="text-muted-foreground">No products found in this category.</p>
          </div>
        )}
      </section>

      {/* Subscription Banner */}
      <section className="p-4">
        <div className="bg-gradient-hero p-4 rounded-lg text-white">
          <h4 className="font-bold mb-2">Monthly Pet Care Plan</h4>
          <p className="text-white/90 text-sm mb-3">
            Get regular deliveries and save 20% on all purchases
          </p>
          <Button 
            variant="secondary" 
            className="bg-white text-primary hover:bg-white/90"
            onClick={() => showComingSoon("Monthly Pet Care Plan", "Get regular deliveries and save 20% on all purchases with automated monthly plans.")}
          >
            Subscribe Now
          </Button>
        </div>
      </section>

      <ComingSoonDialog
        isOpen={comingSoonDialog.isOpen}
        onClose={() => setComingSoonDialog({ isOpen: false, feature: "", description: "" })}
        feature={comingSoonDialog.feature}
        description={comingSoonDialog.description}
      />
    </div>
  );
};

export default ShopPage;