import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

interface PropertyFormData {
  location: string;
  city: string;
  propertyType: string;
  area: string;
  budget: string;
  condition: string;
  additionalDetails: string;
}

interface PropertyFormProps {
  onSubmit: (data: PropertyFormData) => void;
}

/**
 * Form for submitting property details
 * Collects information needed to generate recommendations
 */
const PropertyForm = ({ onSubmit }: PropertyFormProps) => {
  const [formData, setFormData] = useState<PropertyFormData>({
    location: "",
    city: "",
    propertyType: "",
    area: "",
    budget: "",
    condition: "",
    additionalDetails: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const cities = [
    "Mumbai",
    "Delhi NCR",
    "Bangalore",
    "Hyderabad",
    "Chennai",
    "Pune",
    "Kolkata",
    "Ahmedabad",
    "Jaipur",
    "Lucknow",
    "Other",
  ];

  const propertyTypes = [
    "1 BHK Apartment",
    "2 BHK Apartment",
    "3 BHK Apartment",
    "4+ BHK Apartment",
    "Independent House",
    "Villa",
    "Duplex",
    "Row House",
    "Plot with Construction",
  ];

  const budgetRanges = [
    "Under ₹50,000",
    "₹50,000 - ₹1 Lakh",
    "₹1 Lakh - ₹3 Lakhs",
    "₹3 Lakhs - ₹5 Lakhs",
    "₹5 Lakhs - ₹10 Lakhs",
    "Above ₹10 Lakhs",
  ];

  const conditions = [
    "Excellent - Well maintained",
    "Good - Minor repairs needed",
    "Fair - Some renovations required",
    "Needs Work - Major improvements needed",
    "New Construction",
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!formData.location || !formData.city || !formData.propertyType || !formData.area || !formData.budget || !formData.condition) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    onSubmit(formData);
    toast.success("Property submitted successfully!");
    setIsSubmitting(false);
  };

  const updateField = (field: keyof PropertyFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <Card variant="elevated" className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl">Submit Your Property Details</CardTitle>
        <CardDescription>
          Share your property information to receive personalized improvement recommendations
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Location Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="location">
                Locality/Area <span className="text-destructive">*</span>
              </Label>
              <Input
                id="location"
                placeholder="e.g., Koramangala, Bandra West"
                value={formData.location}
                onChange={(e) => updateField("location", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="city">
                City <span className="text-destructive">*</span>
              </Label>
              <Select value={formData.city} onValueChange={(value) => updateField("city", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select city" />
                </SelectTrigger>
                <SelectContent>
                  {cities.map((city) => (
                    <SelectItem key={city} value={city}>
                      {city}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Property Type & Area */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="propertyType">
                Property Type <span className="text-destructive">*</span>
              </Label>
              <Select value={formData.propertyType} onValueChange={(value) => updateField("propertyType", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  {propertyTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="area">
                Built-up Area (sq ft) <span className="text-destructive">*</span>
              </Label>
              <Input
                id="area"
                type="number"
                placeholder="e.g., 1200"
                value={formData.area}
                onChange={(e) => updateField("area", e.target.value)}
              />
            </div>
          </div>

          {/* Budget & Condition */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="budget">
                Improvement Budget <span className="text-destructive">*</span>
              </Label>
              <Select value={formData.budget} onValueChange={(value) => updateField("budget", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select budget range" />
                </SelectTrigger>
                <SelectContent>
                  {budgetRanges.map((budget) => (
                    <SelectItem key={budget} value={budget}>
                      {budget}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="condition">
                Current Condition <span className="text-destructive">*</span>
              </Label>
              <Select value={formData.condition} onValueChange={(value) => updateField("condition", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select condition" />
                </SelectTrigger>
                <SelectContent>
                  {conditions.map((condition) => (
                    <SelectItem key={condition} value={condition}>
                      {condition}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Additional Details */}
          <div className="space-y-2">
            <Label htmlFor="additionalDetails">
              Additional Details (Optional)
            </Label>
            <Textarea
              id="additionalDetails"
              placeholder="Describe any specific areas you'd like to improve or challenges you're facing..."
              value={formData.additionalDetails}
              onChange={(e) => updateField("additionalDetails", e.target.value)}
              className="min-h-[100px]"
            />
          </div>

          {/* Submit Button */}
          <Button 
            type="submit" 
            variant="hero" 
            size="lg" 
            className="w-full"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Submitting..." : "Get Recommendations"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default PropertyForm;
