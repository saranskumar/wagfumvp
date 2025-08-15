import { useState } from "react";
import { Search, X } from "lucide-react";
import { Button } from "./button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./dialog";
import { Input } from "./input";
import { Badge } from "./badge";

interface SearchDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

const SearchDialog = ({ isOpen, onClose }: SearchDialogProps) => {
  const [query, setQuery] = useState("");

  const mockResults = [
    { type: "Product", title: "Pedigree Adult Dog Food", category: "Dog Food" },
    { type: "Service", title: "Vet Consultation", category: "Healthcare" },
    { type: "Tip", title: "How to train your puppy", category: "Training" },
    { type: "Product", title: "Cat Scratching Post", category: "Cat Accessories" },
  ];

  const filteredResults = mockResults.filter(result =>
    result.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md mt-4">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Search size={20} className="text-primary" />
              Search WAGFU
            </div>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X size={16} />
            </Button>
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-3 text-muted-foreground" />
            <Input
              placeholder="Search products, services, tips..."
              className="pl-10"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoFocus
            />
          </div>

          {query && (
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {filteredResults.length > 0 ? (
                filteredResults.map((result, index) => (
                  <div key={index} className="p-3 border rounded-lg hover:bg-muted/50 cursor-pointer">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">{result.title}</p>
                        <p className="text-sm text-muted-foreground">{result.category}</p>
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        {result.type}
                      </Badge>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-6 text-muted-foreground">
                  No results found for "{query}"
                </div>
              )}
            </div>
          )}

          {!query && (
            <div className="space-y-3">
              <h4 className="font-medium text-sm">Popular Searches</h4>
              <div className="flex flex-wrap gap-2">
                {["Dog Food", "Vet Services", "Training Tips", "Cat Toys"].map((term) => (
                  <Badge
                    key={term}
                    variant="outline"
                    className="cursor-pointer hover:bg-primary hover:text-primary-foreground"
                    onClick={() => setQuery(term)}
                  >
                    {term}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SearchDialog;