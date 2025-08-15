export interface Breed {
  id: string;
  name: string;
  category: "Dog" | "Cat";
  image: string;
  size: string;
  lifespan: string;
  temperament: string[];
  care: {
    diet: string;
    grooming: string;  
    exercise: string;
  };
  healthConcerns: string[];
  gallery: string[];
  description: string;
}

export const breeds: Breed[] = [
  {
    id: "golden-retriever",
    name: "Golden Retriever",
    category: "Dog",
    image: "/lovable-uploads/8aa79ada-e84f-4994-b21c-6ac074cd2eb8.png",
    size: "Large (25-34 kg)",
    lifespan: "10-12 years",
    temperament: ["Friendly", "Loyal", "Intelligent", "Active"],
    care: {
      diet: "High-quality dog food with protein and omega-3 fatty acids. 2-3 meals per day based on age and activity level.",
      grooming: "Regular brushing 2-3 times per week to manage shedding. Professional grooming every 6-8 weeks.",
      exercise: "Needs 60-90 minutes of daily exercise including walks, fetch, and swimming. Mental stimulation through training."
    },
    healthConcerns: [
      "Hip and elbow dysplasia",
      "Heart conditions",
      "Eye problems (cataracts, PRA)",
      "Cancer susceptibility",
      "Skin allergies"
    ],
    gallery: [
      "/lovable-uploads/8aa79ada-e84f-4994-b21c-6ac074cd2eb8.png",
      "/lovable-uploads/8aa79ada-e84f-4994-b21c-6ac074cd2eb8.png",
      "/lovable-uploads/8aa79ada-e84f-4994-b21c-6ac074cd2eb8.png"
    ],
    description: "Golden Retrievers are one of the most popular dog breeds known for their friendly disposition and intelligence. Originally bred as hunting dogs, they make excellent family pets and are great with children."
  },
  {
    id: "persian-cat",
    name: "Persian Cat",
    category: "Cat",
    image: "/lovable-uploads/8aa79ada-e84f-4994-b21c-6ac074cd2eb8.png",
    size: "Medium (3-6 kg)",
    lifespan: "12-17 years",
    temperament: ["Calm", "Affectionate", "Gentle", "Quiet"],
    care: {
      diet: "High-quality cat food rich in protein. Wet food preferred to prevent kidney issues. 2-3 small meals daily.",
      grooming: "Daily brushing essential to prevent matting. Professional grooming monthly. Regular eye cleaning required.",
      exercise: "Low to moderate activity. Indoor play sessions and gentle interactive toys. Prefers calm environments."
    },
    healthConcerns: [
      "Respiratory issues (flat face)",
      "Eye problems and excessive tearing",
      "Kidney disease",
      "Hypertrophic cardiomyopathy",
      "Dental issues"
    ],
    gallery: [
      "/lovable-uploads/8aa79ada-e84f-4994-b21c-6ac074cd2eb8.png",
      "/lovable-uploads/8aa79ada-e84f-4994-b21c-6ac074cd2eb8.png",
      "/lovable-uploads/8aa79ada-e84f-4994-b21c-6ac074cd2eb8.png"
    ],
    description: "Persian cats are known for their luxurious long coats and sweet personalities. They are calm, gentle cats that prefer peaceful environments and make wonderful indoor companions."
  },
  {
    id: "beagle",
    name: "Beagle",
    category: "Dog", 
    image: "/lovable-uploads/8aa79ada-e84f-4994-b21c-6ac074cd2eb8.png",
    size: "Medium (9-16 kg)",
    lifespan: "12-15 years",
    temperament: ["Energetic", "Curious", "Friendly", "Gentle"],
    care: {
      diet: "Balanced dog food with controlled portions to prevent obesity. 2 meals per day with measured amounts.",
      grooming: "Weekly brushing to manage shedding. Minimal grooming needs. Regular ear cleaning important.",
      exercise: "Needs 60+ minutes daily exercise. Enjoys walks, hiking, and scent games. Requires secure fencing."
    },
    healthConcerns: [
      "Obesity tendency",
      "Hip dysplasia", 
      "Epilepsy",
      "Eye conditions",
      "Ear infections"
    ],
    gallery: [
      "/lovable-uploads/8aa79ada-e84f-4994-b21c-6ac074cd2eb8.png",
      "/lovable-uploads/8aa79ada-e84f-4994-b21c-6ac074cd2eb8.png",
      "/lovable-uploads/8aa79ada-e84f-4994-b21c-6ac074cd2eb8.png"
    ],
    description: "Beagles are compact, medium-sized hounds originally bred for hunting. They are known for their excellent sense of smell, friendly nature, and make great family pets with proper exercise and training."
  }
];