import { useState } from "react";
import { Heart, ShoppingBag, Stethoscope, Users, MapPin, Lightbulb, Calendar, AlertTriangle, Clock } from "lucide-react";
import MobileHeader from "../ui/mobile-header";
import QuickActionCard from "../ui/quick-action-card";
import ProductCard from "../ui/product-card";
import ComingSoonDialog from "../ui/coming-soon-dialog";
import { useCart } from "@/contexts/CartContext";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";

import { Button } from "../ui/button";
import heroImage from "@/assets/hero-pets.jpg";
import productsImage from "@/assets/products-showcase.jpg";

interface HomePageProps {
  onNavigate: (tab: string) => void;
  onShowFeatures: () => void;
  onShowBreeds: () => void;
}

const HomePage = ({ onNavigate, onShowFeatures, onShowBreeds }: HomePageProps) => {
  const { addToCart } = useCart();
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
  const quickActions = [
    { 
      icon: Lightbulb, 
      title: "Tips & Tricks", 
      description: "Pet care guides",
      action: onShowBreeds
    },
    { 
      icon: Stethoscope, 
      title: "Vet Services", 
      description: "Book appointments",
      action: () => onNavigate("services")
    },
    { 
      icon: Heart, 
      title: "Pet Monitoring", 
      description: "Health tracking",
      action: () => onNavigate("monitoring")
    },
    { 
      icon: Users, 
      title: "Community", 
      description: "Connect with owners",
      action: () => showComingSoon("Community Features", "Connect with fellow pet owners, share experiences, and get advice from the community.")
    },
    { 
      icon: ShoppingBag, 
      title: "Pet Shop", 
      description: "Food & accessories",
      action: () => onNavigate("shop")
    },
    { 
      icon: MapPin, 
      title: "Location", 
      description: "Find nearby services",
      action: () => onNavigate("location")
    },
  ];

  const featuredProducts = [
    {
      title: "Pedigree Adult Dog Food",
      price: "₹1,299",
      originalPrice: "₹1,599",
      image: productsImage,
      category: "Dog Food",
      isPopular: true,
    },
    {
      title: "Royal Canin Cat Food",
      price: "₹2,199",
      originalPrice: "₹2,499",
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


  return (
    <div className="min-h-screen bg-background pb-20">
      <MobileHeader title="WAGFU" showSearch userName="John" />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="bg-gradient-hero p-6 text-white">
          <div className="relative z-10">
            <h2 className="text-2xl font-bold mb-2">Welcome to WAGFU!</h2>
            <p className="text-white/90 mb-4">Your pet's health and happiness, our priority</p>
            <Button 
              variant="secondary" 
              className="bg-white text-primary hover:bg-white/90"
              onClick={onShowFeatures}
            >
              Explore Now
            </Button>
          </div>
          <div className="absolute right-0 top-0 w-1/2 h-full opacity-20">
            <img 
              src={heroImage} 
              alt="Happy pets" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

            {/* Quick Actions */}
      <section className="p-4">
        <h3 className="text-lg font-bold mb-4">Quick Actions</h3>
        <div className="grid grid-cols-3 gap-3">
          {quickActions.map((action, index) => (
            <QuickActionCard
              key={index}
              icon={action.icon}
              title={action.title}
              description={action.description}
              onClick={action.action}
              variant={index === 1 ? "featured" : "default"}
            />
          ))}
        </div>
      </section>

      {/* Quick Insights from Vet Diary */}
      <section className="p-4">
        <h3 className="text-lg font-bold mb-4">Quick Insights</h3>
        <div className="space-y-3">
          <Card className="border-l-4 border-l-secondary">
            <CardContent className="p-4">
              <div className="flex items-start space-x-3">
                <div className="p-2 bg-secondary/10 rounded-full">
                  <AlertTriangle size={16} className="text-secondary" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-sm">Vaccination Due</h4>
                  <p className="text-xs text-muted-foreground">Buddy's annual vaccination is due in 3 days</p>
                </div>
                <Badge variant="secondary" className="text-xs">Urgent</Badge>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-l-4 border-l-primary">
            <CardContent className="p-4">
              <div className="flex items-start space-x-3">
                <div className="p-2 bg-primary/10 rounded-full">
                  <Calendar size={16} className="text-primary" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-sm">Upcoming Appointment</h4>
                  <p className="text-xs text-muted-foreground">Vet checkup scheduled for Luna on Friday, 2 PM</p>
                </div>
                <Badge variant="outline" className="text-xs">Tomorrow</Badge>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-l-4 border-l-wagfu-blue">
            <CardContent className="p-4">
              <div className="flex items-start space-x-3">
                <div className="p-2 bg-wagfu-blue/10 rounded-full">
                  <Clock size={16} className="text-wagfu-blue" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-sm">Medication Reminder</h4>
                  <p className="text-xs text-muted-foreground">Give Buddy his heartworm medication tonight</p>
                </div>
                <Badge variant="outline" className="text-xs">Today</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Food & Treats Section */}
      <section className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold">Food & Treats</h3>
          <Button 
            variant="ghost" 
            className="text-primary"
            onClick={() => onNavigate("shop")}
          >
            See All
          </Button>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          {featuredProducts.map((product, index) => (
            <ProductCard
              key={index}
              title={product.title}
              price={product.price}
              originalPrice={product.originalPrice}
              image={product.image}
              category={product.category}
              isPopular={product.isPopular}
              onAddToCart={() => addToCart({
                id: `home-product-${index}`,
                title: product.title,
                price: product.price,
                image: product.image,
                category: product.category,
              })}
            />
          ))}
        </div>
      </section>

      {/* AI Recommendations Banner */}
      <section className="p-4">
        <div className="bg-gradient-card p-4 rounded-lg border border-primary/20">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-primary rounded-full text-primary-foreground">
              <Heart size={20} />
            </div>
            <div className="flex-1">
              <h4 className="font-semibold">AI-Powered Recommendations</h4>
              <p className="text-sm text-muted-foreground">
                Get personalized pet care tips based on your pet's profile
              </p>
            </div>
            <Button 
              variant="primary" 
              size="sm"
              onClick={() => showComingSoon("AI-Powered Recommendations", "Get personalized recommendations based on your pet's profile, behavior, and health data.")}
            >
              Enable
            </Button>
          </div>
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

export default HomePage;
