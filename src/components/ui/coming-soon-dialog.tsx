import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./dialog";
import { Button } from "./button";
import { Sparkles, Clock, Bell } from "lucide-react";

interface ComingSoonDialogProps {
  isOpen: boolean;
  onClose: () => void;
  feature: string;
  description: string;
}

const ComingSoonDialog = ({ isOpen, onClose, feature, description }: ComingSoonDialogProps) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-primary text-primary-foreground">
            <Sparkles size={32} />
          </div>
          <DialogTitle className="text-xl font-bold">Coming Soon!</DialogTitle>
          <DialogDescription className="text-center">
            {feature} is currently under development
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-4">
              {description}
            </p>
            
            <div className="bg-muted/50 rounded-lg p-4 mb-4">
              <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
                <Clock size={16} />
                <span>We're working hard to bring this to you soon!</span>
              </div>
            </div>
          </div>
          
          <div className="flex space-x-2">
            <Button variant="outline" onClick={onClose} className="flex-1">
              <Bell size={16} className="mr-2" />
              Notify Me
            </Button>
            <Button onClick={onClose} className="flex-1">
              Got It
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ComingSoonDialog;