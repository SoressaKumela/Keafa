import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useData } from "@/contexts/DataContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";
import { SearchIcon } from "lucide-react";

const Search = () => {
  const navigate = useNavigate();
  const { individuals, families } = useData();
  const [nameQuery, setNameQuery] = useState("");
  const [phoneQuery, setPhoneQuery] = useState("");

  const handleSearch = (query: string, type: 'name' | 'phone') => {
    if (!query) {
        toast({
            title: "Empty Search",
            description: "Please enter a name or phone number to search.",
            variant: "default",
        });
        return;
    };

    const lowerCaseQuery = query.toLowerCase();
    let foundId: string | null = null;
    let foundType: 'individual' | 'family' | null = null;

    // Combine both lists to search through them
    const allOrders = [
        ...individuals.map(ind => ({ ...ind, type: 'individual' as const })),
        ...families.map(fam => ({ ...fam, type: 'family' as const }))
    ];
    
    for (const order of allOrders) {
      let isMatch = false;
      if (type === 'name') {
        const searchName = 'firstName' in order ? order.firstName : order.familyName;
        if (searchName.toLowerCase().includes(lowerCaseQuery)) {
          isMatch = true;
        }
      } else { // type === 'phone'
        if (order.phoneNumbers?.primary?.includes(lowerCaseQuery) || order.phoneNumbers?.secondary?.includes(lowerCaseQuery)) {
          isMatch = true;
        }
      }
      
      if (isMatch) {
        foundId = order._id;
        foundType = order.type;
        break; // Stop after finding the first match
      }
    }

    if (foundId) {
      // Navigate to the orders page with the ID of the found order
      // We also add a `type` parameter to help scroll logic if needed in the future
      navigate(`/orders?highlight=${foundId}&type=${foundType}`);
    } else {
      toast({
        title: "Not Found",
        description: "No order matched your search query.",
        variant: "destructive",
      });
    }
  };

  const handleKeyPress = (event: React.KeyboardEvent<HTMLInputElement>, query: string, type: 'name' | 'phone') => {
    if (event.key === 'Enter') {
      handleSearch(query, type);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-serif font-bold text-primary mb-2">Search Orders</h1>
        <p className="text-muted-foreground">Find an order by first name or phone number.</p>
      </div>

      <div className="space-y-6">
        {/* Search by Name */}
        <Card className="shadow-card border-0">
          <CardHeader>
            <CardTitle className="text-primary font-serif">Search by First Name</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center gap-4">
            <div className="flex-grow space-y-2">
              <Label htmlFor="name-search" className="sr-only">Enter first name</Label>
              <Input
                id="name-search"
                value={nameQuery}
                onChange={(e) => setNameQuery(e.target.value)}
                onKeyPress={(e) => handleKeyPress(e, nameQuery, 'name')}
                placeholder="e.g., Abebe"
              />
            </div>
            <Button onClick={() => handleSearch(nameQuery, 'name')} className="self-end">
              <SearchIcon className="w-4 h-4 mr-2" /> Search
            </Button>
          </CardContent>
        </Card>

        {/* Search by Phone */}
        <Card className="shadow-card border-0">
          <CardHeader>
            <CardTitle className="text-primary font-serif">Search by Phone Number</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center gap-4">
            <div className="flex-grow space-y-2">
              <Label htmlFor="phone-search" className="sr-only">Enter phone number</Label>
              <Input
                id="phone-search"
                type="tel"
                value={phoneQuery}
                onChange={(e) => setPhoneQuery(e.target.value)}
                onKeyPress={(e) => handleKeyPress(e, phoneQuery, 'phone')}
                placeholder="e.g., 0911..."
              />
            </div>
            <Button onClick={() => handleSearch(phoneQuery, 'phone')} className="self-end">
              <SearchIcon className="w-4 h-4 mr-2" /> Search
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Search;