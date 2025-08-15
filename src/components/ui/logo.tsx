import { Heart } from "lucide-react";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

const Logo = ({ size = "md", className = "" }: LogoProps) => {
  const sizes = {
    sm: "text-lg",
    md: "text-xl", 
    lg: "text-2xl"
  };

  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      <div className="p-1.5 bg-gradient-primary rounded-lg">
        <Heart size={size === "sm" ? 16 : size === "md" ? 20 : 24} className="text-primary-foreground" />
      </div>
      <span className={`font-bold text-primary ${sizes[size]}`}>
        WAGFU
      </span>
    </div>
  );
};

export default Logo;