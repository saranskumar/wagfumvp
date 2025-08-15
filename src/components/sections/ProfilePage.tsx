import { useState } from "react";
import { Heart, Activity, MapPin, Settings, Plus, Wifi, WifiOff, Calendar, Weight, Stethoscope } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import MobileHeader from "@/components/ui/mobile-header";
import PetCarousel from "@/components/ui/pet-carousel";
import ComingSoonDialog from "@/components/ui/coming-soon-dialog";
import { usePets } from "@/contexts/PetContext";
import heroImage from "@/assets/hero-pets.jpg";

interface Pet {
  id: string;
  name: string;
  breed: string;
  age: string;
  image: string;
  healthScore: number;
  collarConnected: boolean;
  lastSeen: string;
  weight: string;
  nextVet: string;
  vaccinations: {
    name: string;
    dueDate: string;
    status: 'due' | 'overdue' | 'completed';
  }[];
  activityToday: {
    steps: number;
    calories: number;
    sleepHours: number;
  };
}

const ProfilePage = () => {
  const { selectedPet } = usePets();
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

  // Mock data with unique information for each pet
  const getPetData = (pet: any): Pet => {
    if (!pet) return {} as Pet;
    
    const petDataMap: { [key: string]: Pet } = {
      "1": { // Buddy
        id: "1",
        name: "Buddy",
        breed: "Golden Retriever",
        age: "3 years",
        image: "/src/assets/hero-pets.jpg",
        healthScore: 85,
        collarConnected: true,
        lastSeen: "2 mins ago",
        weight: "28 kg",
        nextVet: "Dec 25, 2024",
        vaccinations: [
          { name: "Rabies", dueDate: "Jan 15, 2025", status: "completed" },
          { name: "DHPP", dueDate: "Dec 30, 2024", status: "due" },
          { name: "Bordetella", dueDate: "Feb 5, 2025", status: "completed" },
        ],
        activityToday: {
          steps: 8420,
          calories: 450,
          sleepHours: 12,
        }
      },
      "2": { // Luna
        id: "2",
        name: "Luna",
        breed: "Persian Cat",
        age: "2 years",
        image: "/src/assets/hero-pets.jpg",
        healthScore: 92,
        collarConnected: false,
        lastSeen: "1 hour ago",
        weight: "4.2 kg",
        nextVet: "Jan 10, 2025",
        vaccinations: [
          { name: "FVRCP", dueDate: "Dec 20, 2024", status: "overdue" },
          { name: "Rabies", dueDate: "Mar 15, 2025", status: "completed" },
        ],
        activityToday: {
          steps: 2100,
          calories: 180,
          sleepHours: 16,
        }
      }
    };

    // Add more pets if they exist in context
    return petDataMap[pet.id] || {
      id: pet.id,
      name: pet.name,
      breed: pet.breed,
      age: pet.age,
      image: "/src/assets/hero-pets.jpg",
      healthScore: Math.floor(Math.random() * 30) + 70, // Random health score 70-100
      collarConnected: Math.random() > 0.5,
      lastSeen: ["Just now", "5 mins ago", "30 mins ago", "2 hours ago"][Math.floor(Math.random() * 4)],
      weight: pet.weight,
      nextVet: ["Jan 5, 2025", "Jan 20, 2025", "Feb 10, 2025"][Math.floor(Math.random() * 3)],
      vaccinations: [
        { name: "Annual Checkup", dueDate: "Jan 30, 2025", status: "due" },
      ],
      activityToday: {
        steps: Math.floor(Math.random() * 5000) + 2000,
        calories: Math.floor(Math.random() * 200) + 150,
        sleepHours: Math.floor(Math.random() * 6) + 10,
      }
    };
  };

  const currentPetData = selectedPet ? getPetData(selectedPet) : null;

  const getHealthColor = (score: number) => {
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-yellow-600";
    return "text-red-600";
  };

  const getVaccinationBadge = (status: string) => {
    const variants = {
      completed: "bg-green-100 text-green-800",
      due: "bg-yellow-100 text-yellow-800",
      overdue: "bg-red-100 text-red-800"
    };
    return variants[status as keyof typeof variants] || variants.due;
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <MobileHeader title="Pet Profile" userName="Alex" />
      
      {/* Pet Profiles Carousel */}
      <section className="py-2">
        <PetCarousel />
      </section>
      
      <div className="p-4 space-y-6">

        {/* Detailed Pet Dashboard */}
        {currentPetData && (
          <div className="space-y-4">
            {(() => {
              const pet = currentPetData;
              if (!pet) return null;
              
              return (
                <>
                  {/* Smart Collar Status */}
                  <Card className="bg-gradient-card">
                    <CardHeader className="pb-3">
                      <CardTitle className="flex items-center space-x-2 text-wagfu-gray-dark">
                        <Wifi className={pet.collarConnected ? "text-green-500" : "text-red-500"} size={20} />
                        <span>Smart Collar Status</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className={`font-semibold ${pet.collarConnected ? 'text-green-600' : 'text-red-600'}`}>
                            {pet.collarConnected ? 'Connected' : 'Disconnected'}
                          </p>
                          <p className="text-sm text-wagfu-gray-medium">
                            Last seen: {pet.lastSeen}
                          </p>
                        </div>
                         <Button 
                           size="sm" 
                           variant="outline"
                           className="border-wagfu-blue text-wagfu-blue hover:bg-wagfu-blue hover:text-white"
                           onClick={() => showComingSoon("Monthly Pet Care Plan", "Get a customized monthly care plan tailored to your pet's needs, including reminders and health tracking.")}
                         >
                           <Settings size={16} />
                           Settings
                         </Button>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Health Dashboard */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2 text-wagfu-gray-dark">
                        <Heart className="text-red-500" size={20} />
                        <span>Health Dashboard</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center p-3 bg-wagfu-background-subtle rounded-lg">
                          <Weight size={20} className="mx-auto mb-2 text-wagfu-blue" />
                          <p className="text-sm text-wagfu-gray-medium">Weight</p>
                          <p className="font-semibold text-wagfu-gray-dark">{pet.weight}</p>
                        </div>
                        <div className="text-center p-3 bg-wagfu-background-subtle rounded-lg">
                          <Calendar size={20} className="mx-auto mb-2 text-wagfu-blue" />
                          <p className="text-sm text-wagfu-gray-medium">Next Vet</p>
                          <p className="font-semibold text-wagfu-gray-dark">{pet.nextVet}</p>
                        </div>
                      </div>
                      
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-wagfu-gray-medium">Overall Health</span>
                          <span className={`font-semibold ${getHealthColor(pet.healthScore)}`}>
                            {pet.healthScore}%
                          </span>
                        </div>
                        <Progress 
                          value={pet.healthScore} 
                          className="h-2"
                        />
                      </div>
                    </CardContent>
                  </Card>

                  {/* Activity Tracking */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2 text-wagfu-gray-dark">
                        <Activity className="text-wagfu-orange" size={20} />
                        <span>Today's Activity</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-3 gap-4 text-center">
                        <div className="p-3 bg-wagfu-background-subtle rounded-lg">
                          <p className="text-2xl font-bold text-wagfu-blue">
                            {pet.activityToday.steps.toLocaleString()}
                          </p>
                          <p className="text-xs text-wagfu-gray-medium">Steps</p>
                        </div>
                        <div className="p-3 bg-wagfu-background-subtle rounded-lg">
                          <p className="text-2xl font-bold text-wagfu-orange">
                            {pet.activityToday.calories}
                          </p>
                          <p className="text-xs text-wagfu-gray-medium">Calories</p>
                        </div>
                        <div className="p-3 bg-wagfu-background-subtle rounded-lg">
                          <p className="text-2xl font-bold text-wagfu-blue">
                            {pet.activityToday.sleepHours}h
                          </p>
                          <p className="text-xs text-wagfu-gray-medium">Sleep</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Vaccinations */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2 text-wagfu-gray-dark">
                        <Stethoscope className="text-wagfu-blue" size={20} />
                        <span>Vaccinations</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {pet.vaccinations.map((vaccine, index) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-wagfu-background-subtle rounded-lg">
                            <div>
                              <p className="font-medium text-wagfu-gray-dark">{vaccine.name}</p>
                              <p className="text-sm text-wagfu-gray-medium">Due: {vaccine.dueDate}</p>
                            </div>
                            <Badge className={getVaccinationBadge(vaccine.status)}>
                              {vaccine.status}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </>
              );
            })()}
          </div>
        )}

        <ComingSoonDialog
          isOpen={comingSoonDialog.isOpen}
          onClose={() => setComingSoonDialog({ isOpen: false, feature: "", description: "" })}
          feature={comingSoonDialog.feature}
          description={comingSoonDialog.description}
        />
      </div>
    </div>
  );
};

export default ProfilePage;