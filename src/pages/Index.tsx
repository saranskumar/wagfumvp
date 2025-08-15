import { useState } from "react";
import Navigation from "@/components/layout/Navigation";
import HomePage from "@/components/sections/HomePage";
import ShopPage from "@/components/sections/ShopPage";
import ServicesPage from "@/components/sections/ServicesPage";
import DiaryPage from "@/components/sections/DiaryPage";
import ProfilePage from "@/components/sections/ProfilePage";
import TipsPage from "@/components/sections/TipsPage";
import MonitoringPage from "@/components/sections/MonitoringPage";
import LocationPage from "@/components/sections/LocationPage";
import FeaturesPage from "@/components/sections/FeaturesPage";
import ProductDetailsPage from "@/components/sections/ProductDetailsPage";
import BreedsListPage from "@/components/sections/BreedsListPage";
import BreedDetailsPage from "@/components/sections/BreedDetailsPage";
import CheckoutPage from "@/components/sections/CheckoutPage";
import { breeds } from "@/data/breeds";

const Index = () => {
  const [activeTab, setActiveTab] = useState("home");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedBreed, setSelectedBreed] = useState(null);

  const renderContent = () => {
    switch (activeTab) {
      case "home":
        return (
          <HomePage 
            onNavigate={setActiveTab} 
            onShowFeatures={() => setActiveTab("features")}
            onShowBreeds={() => setActiveTab("breeds-list")}
          />
        );
      case "shop":
        return (
          <ShopPage 
            onShowProductDetails={(product) => {
              setSelectedProduct(product);
              setActiveTab("product-details");
            }}
            onCheckout={() => setActiveTab("checkout")}
          />
        );
      case "services":
        return <ServicesPage />;
      case "diary":
        return <DiaryPage />;
      case "profile":
        return <ProfilePage />;
      case "tips":
        return <TipsPage onBack={() => setActiveTab("home")} />;
      case "monitoring":
        return <MonitoringPage onBack={() => setActiveTab("home")} />;
      case "location":
        return <LocationPage onBack={() => setActiveTab("home")} />;
      case "features":
        return (
          <FeaturesPage 
            onBack={() => setActiveTab("home")}
            onNavigate={setActiveTab}
          />
        );
      case "product-details":
        return selectedProduct ? (
          <ProductDetailsPage 
            product={selectedProduct}
            onBack={() => setActiveTab("shop")}
          />
        ) : null;
      case "breeds-list":
        return (
          <BreedsListPage 
            onBack={() => setActiveTab("home")}
            onBreedSelect={(breedId) => {
              const breed = breeds.find(b => b.id === breedId);
              setSelectedBreed(breed);
              setActiveTab("breed-details");
            }}
          />
        );
      case "breed-details":
        return selectedBreed ? (
          <BreedDetailsPage 
            breed={selectedBreed}
            onBack={() => setActiveTab("breeds-list")}
          />
        ) : null;
      case "checkout":
        return (
          <CheckoutPage 
            onBack={() => setActiveTab("shop")}
            onOrderComplete={() => setActiveTab("home")}
          />
        );
      default:
        return (
          <HomePage 
            onNavigate={setActiveTab} 
            onShowFeatures={() => setActiveTab("features")}
            onShowBreeds={() => setActiveTab("breeds-list")}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {renderContent()}
      {/* Only show navigation on main tabs */}
      {["home", "shop", "services", "diary", "profile"].includes(activeTab) && (
        <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
      )}
    </div>
  );
};

export default Index;
