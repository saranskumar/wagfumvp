import { useState } from "react";
import { Calendar, MapPin, Camera, Users } from "lucide-react";
import MobileHeader from "../ui/mobile-header";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import BookingDialog from "../ui/booking-dialog";
import ComingSoonDialog from "../ui/coming-soon-dialog";
import vetImage from "@/assets/vet-professional.jpg";

const ServicesPage = () => {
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

  const services = [
    {
      title: "Vet Booking",
      description: "Book appointments with verified veterinarians",
      icon: Calendar,
      action: "Book Now",
      featured: true,
    },
    {
      title: "Pet Van Service",
      description: "Pet transport with real-time tracking",
      icon: MapPin,
      action: "Schedule Pickup",
    },
    {
      title: "Pet Social",
      description: "Connect with other pet owners",
      icon: Users,
      action: "Join Community",
    },
    {
      title: "AI Pet Scanner",
      description: "Identify breeds and get insights",
      icon: Camera,
      action: "Scan Pet",
    },
  ];

  const nearbyVets = [
    {
      name: "Dr. Sarah Johnson",
      specialty: "General Practice",
      rating: 4.9,
      distance: "0.8 km",
      available: true,
    },
    {
      name: "Dr. Michael Chen",
      specialty: "Surgery Specialist",
      rating: 4.8,
      distance: "1.2 km",
      available: true,
    },
    {
      name: "Dr. Emily Rodriguez",
      specialty: "Pet Dentistry",
      rating: 4.7,
      distance: "2.1 km",
      available: false,
    },
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      <MobileHeader title="Services" />
      
      {/* Featured Service Banner */}
      <section className="p-4">
        <Card className="bg-gradient-hero text-white border-none shadow-primary">
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <img 
                src={vetImage} 
                alt="Professional veterinarian" 
                className="w-16 h-16 rounded-full object-cover border-2 border-white/20"
              />
              <div className="flex-1">
                <h3 className="font-bold text-lg">Compassionate Vet Care</h3>
                <p className="text-white/90 text-sm">Book your pet's checkup today</p>
                <BookingDialog type="vet" title="Vet Appointment">
                  <Button 
                    variant="secondary" 
                    className="mt-2 bg-white text-primary hover:bg-white/90"
                  >
                    Book Now
                  </Button>
                </BookingDialog>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Services Grid */}
      <section className="p-4">
        <h3 className="text-lg font-bold mb-4">All Services</h3>
        
        <div className="grid grid-cols-2 gap-4">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card 
                key={index} 
                className={`shadow-card hover:shadow-primary transition-all duration-300 transform hover:scale-105 cursor-pointer ${
                  service.featured ? "ring-2 ring-primary/20" : ""
                }`}
              >
                <CardContent className="p-4 text-center">
                  <div className={`p-3 rounded-full mx-auto mb-3 w-fit ${
                    service.featured 
                      ? "bg-gradient-primary text-primary-foreground" 
                      : "bg-primary/10 text-primary"
                  }`}>
                    <Icon size={24} />
                  </div>
                  
                  <h4 className="font-semibold mb-2">{service.title}</h4>
                  <p className="text-xs text-muted-foreground mb-3">
                    {service.description}
                  </p>
                  
                  {service.title === "Vet Booking" ? (
                    <BookingDialog type="vet" title="Vet Appointment">
                      <Button 
                        variant={service.featured ? "primary" : "action"} 
                        size="sm" 
                        className="w-full"
                      >
                        {service.action}
                      </Button>
                    </BookingDialog>
                  ) : service.title === "Pet Van Service" ? (
                    <BookingDialog type="van" title="Pet Van Service">
                      <Button 
                        variant={service.featured ? "primary" : "action"} 
                        size="sm" 
                        className="w-full"
                      >
                        {service.action}
                      </Button>
                    </BookingDialog>
                  ) : (
                    <Button 
                      variant={service.featured ? "primary" : "action"} 
                      size="sm" 
                      className="w-full"
                      onClick={() => {
                        if (service.title === "Pet Social") {
                          showComingSoon("Community Features", "Connect with fellow pet owners, share experiences, and get advice from the community.");
                        } else if (service.title === "AI Pet Scanner") {
                          showComingSoon("AI Pet Scanner", "Use advanced AI to identify your pet's breed, get health insights, and personalized care recommendations.");
                        }
                      }}
                    >
                      {service.action}
                    </Button>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Nearby Vets */}
      <section className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold">Nearby Vets</h3>
          <Button 
            variant="ghost" 
            className="text-primary"
            onClick={() => showComingSoon("Expanded Vet Directory", "Browse all available veterinarians in your area with detailed profiles and reviews.")}
          >
            View All
          </Button>
        </div>
        
        <div className="space-y-3">
          {nearbyVets.map((vet, index) => (
            <Card key={index} className="shadow-soft hover:shadow-card transition-all duration-300">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center text-primary-foreground font-bold">
                      {vet.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    
                    <div>
                      <h4 className="font-semibold">{vet.name}</h4>
                      <p className="text-sm text-muted-foreground">{vet.specialty}</p>
                      <div className="flex items-center space-x-2 mt-1">
                        <span className="text-xs text-primary font-semibold">★ {vet.rating}</span>
                        <span className="text-xs text-muted-foreground">• {vet.distance}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <Badge 
                      variant={vet.available ? "default" : "secondary"}
                      className={vet.available ? "bg-pet-green text-foreground" : ""}
                    >
                      {vet.available ? "Available" : "Busy"}
                    </Badge>
                    
                    <BookingDialog type="vet" title="Vet Appointment">
                      <Button 
                        variant="action" 
                        size="sm" 
                        className="mt-2 w-full"
                        disabled={!vet.available}
                      >
                        Book
                      </Button>
                    </BookingDialog>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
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

export default ServicesPage;