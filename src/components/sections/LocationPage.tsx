import { ArrowLeft, MapPin, Phone, Clock, Star } from "lucide-react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";

interface LocationPageProps {
  onBack: () => void;
}

const LocationPage = ({ onBack }: LocationPageProps) => {
  const nearbyServices = [
    {
      id: 1,
      name: "PetCare Veterinary Clinic",
      type: "Veterinary Clinic",
      distance: "0.8 km",
      rating: 4.8,
      address: "123 Main Street, Downtown",
      phone: "+91 98765 43210",
      hours: "9:00 AM - 8:00 PM",
    },
    {
      id: 2,
      name: "Happy Paws Pet Store",
      type: "Pet Store",
      distance: "1.2 km",
      rating: 4.6,
      address: "456 Oak Avenue, Central",
      phone: "+91 87654 32109",
      hours: "10:00 AM - 9:00 PM",
    },
    {
      id: 3,
      name: "Furry Friends Grooming",
      type: "Pet Grooming",
      distance: "1.5 km",
      rating: 4.7,
      address: "789 Pine Road, Westside",
      phone: "+91 76543 21098",
      hours: "9:00 AM - 6:00 PM",
    },
    {
      id: 4,
      name: "Bark Park Dog Walking",
      type: "Pet Services",
      distance: "2.1 km",
      rating: 4.5,
      address: "321 Elm Street, Northside",
      phone: "+91 65432 10987",
      hours: "6:00 AM - 8:00 PM",
    },
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="sticky top-0 bg-background border-b px-4 py-3 flex items-center space-x-3">
        <Button variant="ghost" size="icon" onClick={onBack}>
          <ArrowLeft size={20} />
        </Button>
        <h1 className="text-lg font-semibold">Nearby Services</h1>
      </div>

      <div className="p-4">
        <div className="mb-6">
          <h2 className="text-xl font-bold mb-2">Pet Services Near You</h2>
          <p className="text-muted-foreground">
            Find the best pet care services in your area
          </p>
        </div>

        <div className="space-y-4">
          {nearbyServices.map((service) => (
            <Card key={service.id} className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <h3 className="font-semibold">{service.name}</h3>
                    <Badge variant="secondary" className="text-xs">
                      {service.distance}
                    </Badge>
                  </div>
                  <p className="text-sm text-primary mb-1">{service.type}</p>
                  <div className="flex items-center space-x-1 mb-2">
                    <Star size={14} className="text-yellow-500 fill-current" />
                    <span className="text-sm font-medium">{service.rating}</span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <MapPin size={14} />
                  <span>{service.address}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone size={14} />
                  <span>{service.phone}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock size={14} />
                  <span>{service.hours}</span>
                </div>
              </div>
              
              <div className="flex space-x-2 mt-4">
                <Button variant="outline" size="sm" className="flex-1">
                  Call Now
                </Button>
                <Button variant="primary" size="sm" className="flex-1">
                  Get Directions
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LocationPage;