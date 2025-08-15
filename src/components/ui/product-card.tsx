import { Button } from "./button";
import { Card, CardContent } from "./card";
import { Badge } from "./badge";

interface ProductCardProps {
  title: string;
  price: string;
  originalPrice?: string;
  image: string;
  category: string;
  isPopular?: boolean;
  onAddToCart: () => void;
}

const ProductCard = ({ 
  title, 
  price, 
  originalPrice, 
  image, 
  category, 
  isPopular = false,
  onAddToCart 
}: ProductCardProps) => {
  return (
    <Card className="relative overflow-hidden shadow-card hover:shadow-primary transition-all duration-300 transform hover:scale-105">
      {isPopular && (
        <Badge className="absolute top-2 left-2 z-10 bg-gradient-primary text-primary-foreground">
          Popular
        </Badge>
      )}
      
      <div className="aspect-square overflow-hidden">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
        />
      </div>
      
      <CardContent className="p-3">
        <div className="space-y-2">
          <Badge variant="secondary" className="text-xs">
            {category}
          </Badge>
          
          <h3 className="font-semibold text-sm line-clamp-2">{title}</h3>
          
          <div className="flex items-center space-x-2">
            <span className="font-bold text-primary">{price}</span>
            {originalPrice && (
              <span className="text-xs text-muted-foreground line-through">
                {originalPrice}
              </span>
            )}
          </div>
          
          <Button 
            variant="action" 
            size="sm" 
            className="w-full mt-2"
            onClick={onAddToCart}
          >
            Add Now
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProductCard;