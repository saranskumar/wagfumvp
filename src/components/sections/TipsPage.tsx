import { ArrowLeft, BookOpen, Heart, Star } from "lucide-react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";

interface TipsPageProps {
  onBack: () => void;
}

const TipsPage = ({ onBack }: TipsPageProps) => {
  const tips = [
    {
      id: 1,
      title: "Daily Exercise for Dogs",
      content: "Dogs need at least 30 minutes of exercise daily to maintain good physical and mental health.",
      category: "Exercise",
      readTime: "3 min read",
      icon: Heart,
    },
    {
      id: 2,
      title: "Cat Grooming Basics",
      content: "Regular brushing helps prevent matting and reduces shedding in cats.",
      category: "Grooming",
      readTime: "5 min read",
      icon: Star,
    },
    {
      id: 3,
      title: "Healthy Pet Diet",
      content: "A balanced diet with proper nutrients is essential for your pet's overall health.",
      category: "Nutrition",
      readTime: "4 min read",
      icon: BookOpen,
    },
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="sticky top-0 bg-background border-b px-4 py-3 flex items-center space-x-3">
        <Button variant="ghost" size="icon" onClick={onBack}>
          <ArrowLeft size={20} />
        </Button>
        <h1 className="text-lg font-semibold">Tips & Tricks</h1>
      </div>

      <div className="p-4">
        <p className="text-muted-foreground mb-6">
          Expert tips and tricks to keep your pets healthy and happy
        </p>

        <div className="space-y-4">
          {tips.map((tip) => {
            const IconComponent = tip.icon;
            return (
              <Card key={tip.id} className="p-4">
                <div className="flex items-start space-x-3">
                  <div className="p-2 bg-primary/10 rounded-full">
                    <IconComponent size={16} className="text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                        {tip.category}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {tip.readTime}
                      </span>
                    </div>
                    <h3 className="font-semibold mb-2">{tip.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {tip.content}
                    </p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default TipsPage;