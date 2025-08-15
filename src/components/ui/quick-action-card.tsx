import { LucideIcon } from "lucide-react";
import { Button } from "./button";

interface QuickActionCardProps {
  icon: LucideIcon;
  title: string;
  description?: string;
  onClick: () => void;
  variant?: "default" | "featured";
}

const QuickActionCard = ({ 
  icon: Icon, 
  title, 
  description, 
  onClick, 
  variant = "default" 
}: QuickActionCardProps) => {
  return (
    <Button
      variant="card"
      onClick={onClick}
      className={`h-auto p-4 flex flex-col items-center text-center space-y-2 ${
        variant === "featured" ? "bg-gradient-card border-primary/20" : ""
      }`}
    >
      <div className={`p-3 rounded-full ${
        variant === "featured" 
          ? "bg-gradient-primary text-primary-foreground" 
          : "bg-primary/10 text-primary"
      }`}>
        <Icon size={24} />
      </div>
      <div>
        <h3 className="font-semibold text-sm">{title}</h3>
        {description && (
          <p className="text-xs text-muted-foreground mt-1">{description}</p>
        )}
      </div>
    </Button>
  );
};

export default QuickActionCard;