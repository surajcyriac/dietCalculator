import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FormData } from "@/pages/FormFlow";

interface RegionStepProps {
  data: FormData;
  updateData: (data: Partial<FormData>) => void;
  onNext: () => void;
  onBack: () => void;
}

const dietaryOptions = [
  { value: "vegetarian", label: "Vegetarian" },
  { value: "vegan", label: "Vegan" },
  { value: "non-veg", label: "Non-Vegetarian" },
  { value: "egg-veg", label: "Eggetarian" },
  { value: "halal", label: "Halal" },
  { value: "jain", label: "Jain" },
  { value: "gluten-free", label: "Gluten-Free" },
  { value: "lactose-free", label: "Lactose-Free" },
];

const RegionStep = ({ data, updateData, onNext, onBack }: RegionStepProps) => {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const toggleDietaryPreference = (value: string) => {
    const current = data.dietaryPreferences || [];
    const updated = current.includes(value)
      ? current.filter((item) => item !== value)
      : [...current, value];
    updateData({ dietaryPreferences: updated });
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    
    if (!data.country) newErrors.country = "Please select your country";
    if (!data.state) newErrors.state = "Please select your state";
    if (!data.dietaryPreferences || data.dietaryPreferences.length === 0) {
      newErrors.dietaryPreferences = "Please select at least one dietary preference";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validate()) {
      onNext();
    }
  };

  return (
    <Card className="p-8 gradient-card shadow-custom-md max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-2">Region & Dietary Preferences</h2>
      <p className="text-muted-foreground mb-6">
        Help us tailor food suggestions to your location and dietary needs
      </p>

      <div className="space-y-6">
        {/* Country */}
        <div>
          <Label htmlFor="country">Country</Label>
          <Select
            value={data.country}
            onValueChange={(value) => updateData({ country: value })}
          >
            <SelectTrigger className="mt-2">
              <SelectValue placeholder="Select your country" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="india">India</SelectItem>
              <SelectItem value="usa">United States</SelectItem>
              <SelectItem value="uk">United Kingdom</SelectItem>
              <SelectItem value="canada">Canada</SelectItem>
              <SelectItem value="australia">Australia</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
          {errors.country && <p className="text-destructive text-sm mt-1">{errors.country}</p>}
        </div>

        {/* State */}
        <div>
          <Label htmlFor="state">State/Region</Label>
          <Select
            value={data.state}
            onValueChange={(value) => updateData({ state: value })}
          >
            <SelectTrigger className="mt-2">
              <SelectValue placeholder="Select your state" />
            </SelectTrigger>
            <SelectContent>
              {data.country === "india" ? (
                <>
                  <SelectItem value="maharashtra">Maharashtra</SelectItem>
                  <SelectItem value="karnataka">Karnataka</SelectItem>
                  <SelectItem value="delhi">Delhi</SelectItem>
                  <SelectItem value="tamil-nadu">Tamil Nadu</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </>
              ) : (
                <>
                  <SelectItem value="state1">State 1</SelectItem>
                  <SelectItem value="state2">State 2</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </>
              )}
            </SelectContent>
          </Select>
          {errors.state && <p className="text-destructive text-sm mt-1">{errors.state}</p>}
        </div>

        {/* Dietary Preferences */}
        <div>
          <Label className="mb-4 block">Dietary Preferences & Restrictions</Label>
          <div className="grid grid-cols-2 gap-4">
            {dietaryOptions.map((option) => (
              <div
                key={option.value}
                className="flex items-center space-x-3 p-3 rounded-lg border border-border hover:bg-muted/50 transition-smooth"
              >
                <Checkbox
                  id={option.value}
                  checked={data.dietaryPreferences?.includes(option.value)}
                  onCheckedChange={() => toggleDietaryPreference(option.value)}
                />
                <Label
                  htmlFor={option.value}
                  className="cursor-pointer flex-1 font-normal"
                >
                  {option.label}
                </Label>
              </div>
            ))}
          </div>
          {errors.dietaryPreferences && (
            <p className="text-destructive text-sm mt-2">{errors.dietaryPreferences}</p>
          )}
        </div>
      </div>

      <div className="flex gap-4 mt-8">
        <Button onClick={onBack} variant="outline" size="lg" className="flex-1">
          Back
        </Button>
        <Button
          onClick={handleNext}
          className="flex-1 gradient-primary text-primary-foreground"
          size="lg"
        >
          Continue
        </Button>
      </div>
    </Card>
  );
};

export default RegionStep;
