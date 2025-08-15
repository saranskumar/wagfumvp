import { useState } from "react";
import { Bell, Search } from "lucide-react";
import { Button } from "./button";
import { Input } from "./input";
import CartDrawer from "./cart-drawer";
import SearchDialog from "./search-dialog";
import NotificationsDialog from "./notifications-dialog";
import Logo from "./logo";

interface MobileHeaderProps {
  title: string;
  showSearch?: boolean;
  userName?: string;
}

const MobileHeader = ({ title, showSearch = false, userName }: MobileHeaderProps) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60 border-b border-border">
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center space-x-3">
          {title === "WAGFU" ? (
            <Logo size="md" />
          ) : (
            <div>
              <h1 className="text-lg font-bold text-foreground">{title}</h1>
              {userName && (
                <p className="text-sm text-muted-foreground">Welcome, {userName}!</p>
              )}
            </div>
          )}
        </div>
        
        <div className="flex items-center space-x-2">
          {showSearch && (
            <Button variant="ghost" size="icon" onClick={() => setIsSearchOpen(true)}>
              <Search size={20} />
            </Button>
          )}
          <CartDrawer />
          <Button 
            variant="ghost" 
            size="icon" 
            className="relative" 
            onClick={() => setIsNotificationsOpen(true)}
          >
            <Bell size={20} />
            <span className="absolute -top-1 -right-1 h-3 w-3 bg-primary rounded-full text-xs flex items-center justify-center text-primary-foreground">
              2
            </span>
          </Button>
        </div>
      </div>
      
      <SearchDialog isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      <NotificationsDialog isOpen={isNotificationsOpen} onClose={() => setIsNotificationsOpen(false)} />
    </header>
  );
};

export default MobileHeader;