import { useState } from "react";
import { Upload, FileText, Camera, Pill } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

interface UploadDialogProps {
  children: React.ReactNode;
  onUpload: (data: { type: string; content: string; file?: File }) => void;
}

const UploadDialog = ({ children, onUpload }: UploadDialogProps) => {
  const [selectedType, setSelectedType] = useState<string>("");
  const [textContent, setTextContent] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [open, setOpen] = useState(false);

  const uploadTypes = [
    {
      id: "doctor-note",
      title: "Doctor's Note",
      description: "Paste message from vet",
      icon: FileText,
    },
    {
      id: "prescription",
      title: "Prescription",
      description: "Upload prescription image",
      icon: Pill,
    },
    {
      id: "document",
      title: "Medical Document",
      description: "Upload any medical file",
      icon: Upload,
    },
    {
      id: "photo",
      title: "Photo",
      description: "Upload medical photos",
      icon: Camera,
    },
  ];

  const handleSubmit = () => {
    if (selectedType && (textContent || selectedFile)) {
      onUpload({
        type: selectedType,
        content: textContent,
        file: selectedFile || undefined,
      });
      setSelectedType("");
      setTextContent("");
      setSelectedFile(null);
      setOpen(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md bg-background border border-border">
        <DialogHeader>
          <DialogTitle>Add Medical Record</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          {/* Type Selection */}
          <div className="grid grid-cols-2 gap-3">
            {uploadTypes.map((type) => {
              const Icon = type.icon;
              return (
                <button
                  key={type.id}
                  className={`p-3 border rounded-lg text-left transition-all duration-200 hover:border-primary/50 ${
                    selectedType === type.id
                      ? "border-primary bg-primary/5"
                      : "border-border"
                  }`}
                  onClick={() => setSelectedType(type.id)}
                >
                  <Icon className="w-5 h-5 mb-2 text-primary" />
                  <h3 className="font-medium text-sm">{type.title}</h3>
                  <p className="text-xs text-muted-foreground">{type.description}</p>
                </button>
              );
            })}
          </div>

          {/* Content Input */}
          {selectedType && (
            <div className="space-y-3">
              {(selectedType === "doctor-note") && (
                <div>
                  <Label htmlFor="text-content">Doctor's Message</Label>
                  <Textarea
                    id="text-content"
                    placeholder="Paste the message from your vet here..."
                    value={textContent}
                    onChange={(e) => setTextContent(e.target.value)}
                    className="min-h-[100px]"
                  />
                </div>
              )}
              
              {(selectedType === "prescription" || selectedType === "document" || selectedType === "photo") && (
                <div>
                  <Label htmlFor="file-upload">Upload File</Label>
                  <Input
                    id="file-upload"
                    type="file"
                    onChange={handleFileChange}
                    accept={selectedType === "photo" ? "image/*" : "*/*"}
                    className="cursor-pointer"
                  />
                  {selectedFile && (
                    <p className="text-sm text-muted-foreground mt-1">
                      Selected: {selectedFile.name}
                    </p>
                  )}
                </div>
              )}
            </div>
          )}

          <div className="flex gap-2 justify-end pt-4">
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleSubmit}
              disabled={!selectedType || (!textContent && !selectedFile)}
            >
              Add Record
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default UploadDialog;