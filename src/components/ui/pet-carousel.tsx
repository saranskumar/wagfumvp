import { useState } from "react";
import { Plus } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "./avatar";
import { Button } from "./button";
import AddPetDialog from "./add-pet-dialog";
import { usePets } from "@/contexts/PetContext";

const PetCarousel = () => {
  const [isAddPetOpen, setIsAddPetOpen] = useState(false);
  const { pets, selectPet } = usePets();
  return (
    <div className="px-4 py-3 border-b">
      <div className="flex items-center space-x-4 overflow-x-auto scrollbar-hide">
        {pets.map((pet) => (
          <div 
            key={pet.id} 
            className="flex flex-col items-center space-y-1 flex-shrink-0 cursor-pointer"
            onClick={() => selectPet(pet.id)}
          >
            <div className={`relative ${
              pet.isSelected 
                ? "ring-2 ring-primary ring-offset-2 ring-offset-background rounded-full" 
                : ""
            }`}>
              <Avatar className="w-14 h-14">
                <AvatarImage src={pet.photo || "/placeholder.svg"} alt={pet.name} />
                <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                  {pet.name[0]}
                </AvatarFallback>
              </Avatar>
              {pet.isSelected && (
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-primary rounded-full border-2 border-background flex items-center justify-center">
                  <div className="w-1.5 h-1.5 bg-white rounded-full" />
                </div>
              )}
            </div>
            <span className="text-xs font-medium text-center max-w-[60px] truncate">
              {pet.name}
            </span>
          </div>
        ))}
        
        {/* Add Pet Button */}
        <div className="flex flex-col items-center space-y-1 flex-shrink-0">
          <Button
            variant="outline"
            size="icon"
            className="w-14 h-14 rounded-full border-dashed border-2 border-muted-foreground/40 hover:border-primary"
            onClick={() => setIsAddPetOpen(true)}
          >
            <Plus size={20} className="text-muted-foreground" />
          </Button>
          <span className="text-xs font-medium text-muted-foreground">
            Add Pet
          </span>
        </div>
      </div>

      <AddPetDialog 
        isOpen={isAddPetOpen} 
        onClose={() => setIsAddPetOpen(false)} 
      />
    </div>
  );
};

export default PetCarousel;