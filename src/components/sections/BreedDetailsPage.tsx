import { ArrowLeft, Heart, Share2, MapPin, Clock, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Breed } from "@/data/breeds";

interface BreedDetailsPageProps {
  breed: Breed;
  onBack: () => void;
}

const BreedDetailsPage = ({ breed, onBack }: BreedDetailsPageProps) => {
  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-card/95 backdrop-blur border-b border-border">
        <div className="flex items-center justify-between p-4">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft size={20} />
          </Button>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="icon">
              <Heart size={20} />
            </Button>
            <Button variant="ghost" size="icon">
              <Share2 size={20} />
            </Button>
          </div>
        </div>
      </div>

      {/* Hero Image */}
      <div className="relative">
        <img 
          src={breed.image} 
          alt={breed.name}
          className="w-full h-80 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-4 left-4 text-white">
          <Badge className="mb-2 bg-primary">{breed.category}</Badge>
          <h1 className="text-3xl font-bold">{breed.name}</h1>
        </div>
      </div>

      {/* Overview */}
      <div className="p-6 space-y-6">
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center p-3 bg-muted/50 rounded-lg">
            <Users size={20} className="mx-auto mb-1 text-primary" />
            <p className="text-xs text-muted-foreground">Size</p>
            <p className="font-semibold text-sm">{breed.size}</p>
          </div>
          <div className="text-center p-3 bg-muted/50 rounded-lg">
            <Clock size={20} className="mx-auto mb-1 text-primary" />
            <p className="text-xs text-muted-foreground">Lifespan</p>
            <p className="font-semibold text-sm">{breed.lifespan}</p>
          </div>
          <div className="text-center p-3 bg-muted/50 rounded-lg">
            <Heart size={20} className="mx-auto mb-1 text-primary" />
            <p className="text-xs text-muted-foreground">Type</p>
            <p className="font-semibold text-sm">{breed.category}</p>
          </div>
        </div>

        {/* Description */}
        <Card>
          <CardHeader>
            <CardTitle>About {breed.name}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground leading-relaxed">
              {breed.description}
            </p>
          </CardContent>
        </Card>

        {/* Temperament */}
        <Card>
          <CardHeader>
            <CardTitle>Temperament</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {breed.temperament.map((trait, index) => (
                <Badge key={index} variant="secondary">
                  {trait}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Care Requirements */}
        <Card>
          <CardHeader>
            <CardTitle>Care Requirements</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold mb-2 text-primary">Diet</h4>
              <p className="text-sm text-muted-foreground">{breed.care.diet}</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2 text-primary">Grooming</h4>
              <p className="text-sm text-muted-foreground">{breed.care.grooming}</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2 text-primary">Exercise</h4>
              <p className="text-sm text-muted-foreground">{breed.care.exercise}</p>
            </div>
          </CardContent>
        </Card>

        {/* Health Concerns */}
        <Card>
          <CardHeader>
            <CardTitle>Common Health Concerns</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {breed.healthConcerns.map((concern, index) => (
                <li key={index} className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">{concern}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Gallery */}
        <Card>
          <CardHeader>
            <CardTitle>Gallery</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-2">
              {breed.gallery.map((image, index) => (
                <img 
                  key={index}
                  src={image} 
                  alt={`${breed.name} ${index + 1}`}
                  className="aspect-square object-cover rounded-lg"
                />
              ))}
            </div>
          </CardContent>
        </Card>

        {/* CTA Button */}
        <Button className="w-full h-12">
          Find {breed.name} Breeders Near You
        </Button>
      </div>
    </div>
  );
};

export default BreedDetailsPage;