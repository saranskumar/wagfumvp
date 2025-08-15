import { useState } from "react";
import { ArrowLeft, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { breeds } from "@/data/breeds";

interface BreedsListPageProps {
  onBack: () => void;
  onBreedSelect: (breedId: string) => void;
}

const BreedsListPage = ({ onBack, onBreedSelect }: BreedsListPageProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredBreeds = breeds.filter(breed => {
    const matchesSearch = breed.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === "All" || breed.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-card/95 backdrop-blur border-b border-border">
        <div className="flex items-center justify-between p-4">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft size={20} />
          </Button>
          <h1 className="text-lg font-bold">Breed Library</h1>
          <div className="w-10" /> {/* Spacer */}
        </div>
      </div>

      {/* Search and Filters */}
      <div className="p-4 space-y-4 border-b border-border">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-3 text-muted-foreground" />
          <Input
            placeholder="Search breeds..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <div className="flex space-x-2">
          {["All", "Dog", "Cat"].map((category) => (
            <Badge
              key={category}
              variant={activeCategory === category ? "default" : "secondary"}
              className={`cursor-pointer transition-all duration-300 ${
                activeCategory === category 
                  ? "bg-primary text-primary-foreground" 
                  : "hover:bg-primary/10"
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </Badge>
          ))}
        </div>
      </div>

      {/* Breeds Grid */}
      <div className="p-4 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold">
            {activeCategory === "All" ? "All Breeds" : `${activeCategory} Breeds`}
          </h3>
          <span className="text-sm text-muted-foreground">
            {filteredBreeds.length} breeds
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {filteredBreeds.map((breed) => (
            <div
              key={breed.id}
              className="flex items-center p-4 bg-card rounded-lg border border-border hover:shadow-card transition-all duration-300 cursor-pointer"
              onClick={() => onBreedSelect(breed.id)}
            >
              <img 
                src={breed.image} 
                alt={breed.name}
                className="w-16 h-16 rounded-lg object-cover mr-4"
              />
              
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-foreground">{breed.name}</h3>
                  <Badge variant="secondary" className="text-xs">
                    {breed.category}
                  </Badge>
                </div>
                
                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                  <span>{breed.size}</span>
                  <span>•</span>
                  <span>{breed.lifespan}</span>
                </div>
                
                <div className="flex flex-wrap gap-1">
                  {breed.temperament.slice(0, 3).map((trait, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {trait}
                    </Badge>
                  ))}
                  {breed.temperament.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{breed.temperament.length - 3}
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredBreeds.length === 0 && (
          <div className="text-center py-8">
            <p className="text-muted-foreground">No breeds found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BreedsListPage;