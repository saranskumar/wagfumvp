import { ArrowLeft, Palette, Zap, Heart, ShoppingBag, Book, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import MobileHeader from "@/components/ui/mobile-header";

interface FeaturesPageProps {
  onBack: () => void;
  onNavigate: (tab: string) => void;
}

const FeaturesPage = ({ onBack, onNavigate }: FeaturesPageProps) => {
  const features = [
    {
      icon: Palette,
      title: "Personalise",
      description: "Choose custom colors, fonts, and themes that match your preferences. Create a unique experience for your pet's profile.",
      action: () => onNavigate("profile")
    },
    {
      icon: Zap,
      title: "Quick Actions",
      description: "Control your phone with simple gestures. Access tips, set reminders, and use shortcuts for faster navigation.",
      action: () => onNavigate("home")
    },
    {
      icon: Heart,
      title: "Pet Health Tracker",
      description: "Monitor vaccinations, track medications, and schedule regular checkups to keep your pet healthy and happy.",
      action: () => onNavigate("monitoring")
    },
    {
      icon: ShoppingBag,
      title: "Shopping",
      description: "Enjoy immersive and engaging entertainment experiences. Buy food, toys, and accessories directly from the app with easy checkout.",
      action: () => onNavigate("shop")
    },
    {
      icon: Book,
      title: "Breed Library",
      description: "Discover new ways to care for your pet. Learn about different dog and cat breeds, their needs, and characteristics.",
      action: () => onNavigate("tips")
    },
    {
      icon: FileText,
      title: "Vet Diary",
      description: "Protect your digital life with Motorola security features. Keep track of vet visits, care notes, and important health records.",
      action: () => onNavigate("diary")
    }
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      <MobileHeader title="Features" />
      
      {/* Header */}
      <div className="p-6 bg-gradient-hero text-white">
        <Button 
          variant="ghost" 
          size="icon" 
          className="mb-4 text-white hover:bg-white/10"
          onClick={onBack}
        >
          <ArrowLeft size={20} />
        </Button>
        
        <div className="space-y-2">
          <h1 className="text-2xl font-bold">Do more with WAGFU</h1>
          <p className="text-white/90">
            Make every day easier with unique gestures and pet care features
          </p>
        </div>
      </div>

      {/* Features List */}
      <div className="p-4 space-y-3">
        {features.map((feature, index) => (
          <div
            key={index}
            className="group flex items-center p-4 bg-card rounded-lg border border-border hover:shadow-card transition-all duration-300 cursor-pointer"
            onClick={feature.action}
          >
            <div className="flex items-center space-x-4 flex-1">
              <div className="p-3 bg-primary/10 rounded-full group-hover:bg-primary/20 transition-colors">
                <feature.icon size={24} className="text-primary" />
              </div>
              
              <div className="flex-1 space-y-1">
                <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
            
            <div className="w-6 h-6 flex items-center justify-center">
              <div className="w-2 h-2 bg-muted-foreground rounded-full group-hover:bg-primary transition-colors" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturesPage;