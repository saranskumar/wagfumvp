import React, { createContext, useContext, useState, useEffect } from 'react';
import { toast } from '@/hooks/use-toast';

export interface Pet {
  id: string;
  name: string;
  type: string;
  breed: string;
  age: string;
  weight: string;
  description: string;
  photo?: string;
  isSelected: boolean;
}

interface PetContextType {
  pets: Pet[];
  selectedPet: Pet | null;
  addPet: (pet: Omit<Pet, 'id' | 'isSelected'>) => void;
  selectPet: (id: string) => void;
  updatePet: (id: string, updates: Partial<Pet>) => void;
  removePet: (id: string) => void;
}

const PetContext = createContext<PetContextType | undefined>(undefined);

const STORAGE_KEY = 'wagfu_pets';

const defaultPets: Pet[] = [
  {
    id: '1',
    name: 'Buddy',
    type: 'Dog',
    breed: 'Golden Retriever',
    age: '3 years',
    weight: '28 kg',
    description: 'Friendly and energetic',
    isSelected: true,
  },
  {
    id: '2',
    name: 'Luna',
    type: 'Cat',
    breed: 'Persian',
    age: '2 years',
    weight: '4 kg',
    description: 'Calm and affectionate',
    isSelected: false,
  },
];

export const PetProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [pets, setPets] = useState<Pet[]>([]);

  // Load pets from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setPets(JSON.parse(saved));
      } catch {
        setPets(defaultPets);
      }
    } else {
      setPets(defaultPets);
    }
  }, []);

  // Save pets to localStorage whenever pets change
  useEffect(() => {
    if (pets.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(pets));
    }
  }, [pets]);

  const selectedPet = pets.find(pet => pet.isSelected) || pets[0] || null;

  const addPet = (petData: Omit<Pet, 'id' | 'isSelected'>) => {
    const newPet: Pet = {
      ...petData,
      id: Date.now().toString(),
      isSelected: pets.length === 0, // Select first pet if none exist
    };
    
    setPets(prev => [...prev, newPet]);
    toast({
      title: "Pet added successfully!",
      description: `${newPet.name} has been added to your profile`,
    });
  };

  const selectPet = (id: string) => {
    setPets(prev =>
      prev.map(pet => ({
        ...pet,
        isSelected: pet.id === id,
      }))
    );
  };

  const updatePet = (id: string, updates: Partial<Pet>) => {
    setPets(prev =>
      prev.map(pet =>
        pet.id === id ? { ...pet, ...updates } : pet
      )
    );
  };

  const removePet = (id: string) => {
    setPets(prev => {
      const filtered = prev.filter(pet => pet.id !== id);
      // If we removed the selected pet, select the first remaining one
      if (prev.find(pet => pet.id === id)?.isSelected && filtered.length > 0) {
        filtered[0].isSelected = true;
      }
      return filtered;
    });
  };

  return (
    <PetContext.Provider value={{
      pets,
      selectedPet,
      addPet,
      selectPet,
      updatePet,
      removePet,
    }}>
      {children}
    </PetContext.Provider>
  );
};

export const usePets = () => {
  const context = useContext(PetContext);
  if (context === undefined) {
    throw new Error('usePets must be used within a PetProvider');
  }
  return context;
};