import { useState } from "react";
import { Plus, Calendar, Pill, Scissors, Heart, FileText, Image as ImageIcon } from "lucide-react";
import MobileHeader from "../ui/mobile-header";
import UploadDialog from "../ui/upload-dialog";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";

const DiaryPage = () => {
  const [uploadedRecords, setUploadedRecords] = useState<Array<{
    id: string;
    type: string;
    content: string;
    fileName?: string;
    timestamp: string;
    pet: string;
  }>>([
    {
      id: "1",
      type: "doctor-note",
      content: "Patient showing good recovery from surgery. Continue medication for 5 more days.",
      timestamp: "Dec 20, 2024 - 2:30 PM",
      pet: "Buddy"
    },
    {
      id: "2", 
      type: "prescription",
      content: "",
      fileName: "prescription_dec19.pdf",
      timestamp: "Dec 19, 2024 - 10:15 AM",
      pet: "Luna"
    }
  ]);

  const handleUpload = (data: { type: string; content: string; file?: File }) => {
    const newRecord = {
      id: Date.now().toString(),
      type: data.type,
      content: data.content,
      fileName: data.file?.name,
      timestamp: new Date().toLocaleString(),
      pet: "Buddy" // Default for demo
    };
    setUploadedRecords(prev => [newRecord, ...prev]);
  };

  const getRecordIcon = (type: string) => {
    switch (type) {
      case "doctor-note":
        return FileText;
      case "prescription":
        return Pill;
      case "photo":
        return ImageIcon;
      default:
        return FileText;
    }
  };

  const upcomingReminders = [
    {
      type: "vaccination",
      title: "Annual Vaccination",
      pet: "Buddy",
      date: "Tomorrow, 10:00 AM",
      icon: Pill,
      urgent: true,
    },
    {
      type: "grooming", 
      title: "Grooming Session",
      pet: "Luna",
      date: "Dec 28, 2:00 PM",
      icon: Scissors,
      urgent: false,
    },
  ];

  const healthHistory = [
    {
      date: "Dec 15, 2024",
      type: "Vaccination",
      vet: "Dr. Sarah Johnson", 
      notes: "Annual vaccination completed. All vitals normal.",
      pet: "Buddy",
    },
    {
      date: "Nov 28, 2024",
      type: "Checkup",
      vet: "Dr. Michael Chen",
      notes: "Routine checkup. Weight: 25kg. Healthy and active.",
      pet: "Luna",
    },
  ];

  const pets = [
    { name: "Buddy", type: "Golden Retriever", age: "3 years" },
    { name: "Luna", type: "Persian Cat", age: "2 years" },
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      <MobileHeader title="Vet Diary" />
      
      {/* Pet Selection */}
      <section className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold">My Pets</h3>
          <Button variant="ghost" size="sm">
            <Plus size={16} className="mr-1" />
            Add Pet
          </Button>
        </div>
        
        <div className="flex space-x-3 overflow-x-auto pb-2">
          {pets.map((pet, index) => (
            <div key={index} className="flex-shrink-0">
              <Card className="w-24 h-20 cursor-pointer shadow-soft hover:shadow-card transition-all duration-300 transform hover:scale-105">
                <CardContent className="p-2 text-center">
                  <div className="w-8 h-8 bg-gradient-primary rounded-full mx-auto mb-1 flex items-center justify-center text-primary-foreground text-xs font-bold">
                    {pet.name[0]}
                  </div>
                  <p className="text-xs font-semibold truncate">{pet.name}</p>
                  <p className="text-xs text-muted-foreground truncate">{pet.age}</p>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </section>

      {/* Upcoming Reminders */}
      <section className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold">Upcoming Reminders</h3>
          <Button variant="ghost" className="text-primary">
            <Calendar size={16} className="mr-1" />
            Calendar
          </Button>
        </div>
        
        <div className="space-y-3">
          {upcomingReminders.map((reminder, index) => {
            const Icon = reminder.icon;
            return (
              <Card 
                key={index} 
                className={`shadow-card hover:shadow-primary transition-all duration-300 ${
                  reminder.urgent ? "ring-2 ring-primary/30 bg-primary/5" : ""
                }`}
              >
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-full ${
                      reminder.urgent 
                        ? "bg-gradient-primary text-primary-foreground" 
                        : "bg-primary/10 text-primary"
                    }`}>
                      <Icon size={20} />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <h4 className="font-semibold">{reminder.title}</h4>
                        {reminder.urgent && (
                          <Badge variant="destructive" className="text-xs">
                            Urgent
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {reminder.pet} • {reminder.date}
                      </p>
                    </div>
                    
                    <Button variant="action" size="sm">
                      Set Reminder
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Medical Records */}
      <section className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold">Medical Records</h3>
          <Button variant="ghost" className="text-primary">
            View All
          </Button>
        </div>
        
        <div className="space-y-3">
          {uploadedRecords.map((record) => {
            const Icon = getRecordIcon(record.type);
            return (
              <Card key={record.id} className="shadow-soft hover:shadow-card transition-all duration-300">
                <CardContent className="p-4">
                  <div className="flex items-start space-x-3">
                    <div className="p-2 bg-primary/10 text-primary rounded-full">
                      <Icon size={16} />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold capitalize">
                          {record.type.replace("-", " ")}
                        </h4>
                        <span className="text-xs text-muted-foreground">{record.timestamp}</span>
                      </div>
                      
                      <p className="text-sm text-muted-foreground mb-2">
                        {record.pet}
                      </p>
                      
                      {record.content && (
                        <p className="text-sm bg-secondary/50 p-2 rounded-md mb-2">
                          {record.content}
                        </p>
                      )}
                      
                      {record.fileName && (
                        <div className="inline-flex items-center text-xs text-primary bg-primary/10 px-2 py-1 rounded">
                          <FileText size={12} className="mr-1" />
                          {record.fileName}
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Health History */}
      <section className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold">Health History</h3>
          <Button variant="ghost" className="text-primary">
            View All
          </Button>
        </div>
        
        <div className="space-y-3">
          {healthHistory.map((record, index) => (
            <Card key={index} className="shadow-soft hover:shadow-card transition-all duration-300">
              <CardContent className="p-4">
                <div className="flex items-start space-x-3">
                  <div className="w-3 h-3 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold">{record.type}</h4>
                      <span className="text-xs text-muted-foreground">{record.date}</span>
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-2">
                      {record.pet} • {record.vet}
                    </p>
                    
                    <p className="text-sm bg-secondary/50 p-2 rounded-md">
                      {record.notes}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* AI Summary Banner */}
      <section className="p-4">
        <Card className="bg-gradient-card border-primary/20">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-primary rounded-full text-primary-foreground">
                <Heart size={20} />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold">AI Health Insights</h4>
                <p className="text-sm text-muted-foreground">
                  Get personalized health recommendations for your pets
                </p>
              </div>
              <Button variant="primary" size="sm">
                Generate
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Sticky Upload Button */}
      <UploadDialog onUpload={handleUpload}>
        <Button
          size="icon"
          className="fixed bottom-24 right-4 h-14 w-14 rounded-full shadow-lg bg-primary hover:bg-primary/90 z-50"
        >
          <Plus size={24} />
        </Button>
      </UploadDialog>
    </div>
  );
};

export default DiaryPage;