import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./dialog";
import { Button } from "./button";
import { Bell, Calendar, Heart, ShoppingBag, CheckCircle, AlertCircle, Info } from "lucide-react";
import { Badge } from "./badge";

interface NotificationsDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Notification {
  id: string;
  type: 'reminder' | 'health' | 'order' | 'achievement';
  title: string;
  message: string;
  time: string;
  isRead: boolean;
}

const NotificationsDialog = ({ isOpen, onClose }: NotificationsDialogProps) => {
  const notifications: Notification[] = [
    {
      id: "1",
      type: "reminder",
      title: "Vaccination Due",
      message: "Luna's FVRCP vaccination is overdue. Schedule an appointment today.",
      time: "2 hours ago",
      isRead: false
    },
    {
      id: "2",
      type: "health",
      title: "Health Report Ready",
      message: "Buddy's weekly health report is now available. Overall score: 85%",
      time: "1 day ago",
      isRead: false
    },
    {
      id: "3",
      type: "order",
      title: "Order Delivered",
      message: "Your order of Pedigree Adult Dog Food has been delivered.",
      time: "2 days ago",
      isRead: true
    },
    {
      id: "4",
      type: "achievement",
      title: "Step Goal Achieved!",
      message: "Buddy completed 10,000 steps today! Great job!",
      time: "3 days ago",
      isRead: true
    },
    {
      id: "5",
      type: "reminder",
      title: "Feeding Time",
      message: "It's time for Luna's evening meal. Don't forget the supplements!",
      time: "5 days ago",
      isRead: true
    }
  ];

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'reminder':
        return <Calendar className="text-blue-500" size={20} />;
      case 'health':
        return <Heart className="text-red-500" size={20} />;
      case 'order':
        return <ShoppingBag className="text-green-500" size={20} />;
      case 'achievement':
        return <CheckCircle className="text-purple-500" size={20} />;
      default:
        return <Info className="text-gray-500" size={20} />;
    }
  };

  const getNotificationBadge = (type: string) => {
    const variants = {
      reminder: "bg-blue-100 text-blue-800",
      health: "bg-red-100 text-red-800",
      order: "bg-green-100 text-green-800",
      achievement: "bg-purple-100 text-purple-800"
    };
    return variants[type as keyof typeof variants] || "bg-gray-100 text-gray-800";
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md max-h-[80vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <div className="flex items-center space-x-2">
            <Bell className="text-primary" size={24} />
            <DialogTitle>Notifications</DialogTitle>
          </div>
          <DialogDescription>
            Stay updated with your pet's activities and reminders
          </DialogDescription>
        </DialogHeader>
        
        <div className="flex-1 overflow-y-auto space-y-3 pr-2">
          {notifications.map((notification) => (
            <div 
              key={notification.id} 
              className={`p-3 rounded-lg border transition-colors ${
                notification.isRead 
                  ? 'bg-muted/30 border-muted' 
                  : 'bg-background border-primary/20 shadow-sm'
              }`}
            >
              <div className="flex items-start space-x-3">
                <div className="mt-1">
                  {getNotificationIcon(notification.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-1">
                    <h4 className={`text-sm font-medium ${
                      notification.isRead ? 'text-muted-foreground' : 'text-foreground'
                    }`}>
                      {notification.title}
                    </h4>
                    {!notification.isRead && (
                      <div className="w-2 h-2 bg-primary rounded-full" />
                    )}
                  </div>
                  <p className={`text-xs ${
                    notification.isRead ? 'text-muted-foreground' : 'text-foreground/80'
                  }`}>
                    {notification.message}
                  </p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs text-muted-foreground">
                      {notification.time}
                    </span>
                    <Badge className={getNotificationBadge(notification.type)}>
                      {notification.type}
                    </Badge>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="flex space-x-2 pt-3 border-t">
          <Button variant="outline" onClick={onClose} className="flex-1">
            Mark All Read
          </Button>
          <Button onClick={onClose} className="flex-1">
            Done
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default NotificationsDialog;