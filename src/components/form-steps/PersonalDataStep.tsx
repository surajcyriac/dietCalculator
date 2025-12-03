import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FormData } from "@/pages/FormFlow";
import { Activity } from "lucide-react";

interface PersonalDataStepProps {
  data: FormData;
  updateData: (data: Partial<FormData>) => void;
  onNext: () => void;
}

const bodyTypes = [
  {
    value: "ectomorph",
    label: "Ectomorph",
    description: "Lean, hard to gain weight",
  },
  {
    value: "endomorph",
    label: "Endomorph",
    description: "Higher body fat, gain easily",
  },
  {
    value: "mesomorph",
    label: "Mesomorph",
    description: "Athletic, muscular build",
  },
];

const PersonalDataStep = ({ data, updateData, onNext }: PersonalDataStepProps) => {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const calculateBMR = () => {
    if (!data.weight || !data.height || !data.age || !data.gender) return 0;
    
    // Mifflin-St Jeor Equation
    const weightKg = data.weight;
    const heightCm = data.height;
    const age = data.age;
    
    if (data.gender === "male") {
      return Math.round(10 * weightKg + 6.25 * heightCm - 5 * age + 5);
    } else {
      return Math.round(10 * weightKg + 6.25 * heightCm - 5 * age - 161);
    }
  };

  const calculateMaintenanceCalories = () => {
    const bmr = calculateBMR();
    const multipliers: Record<string, number> = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725,
      very_active: 1.9,
    };
    
    return data.activityLevel
      ? Math.round(bmr * multipliers[data.activityLevel])
      : 0;
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    
    if (!data.gender) newErrors.gender = "Please select your gender";
    if (!data.age || data.age < 15 || data.age > 100) newErrors.age = "Please enter a valid age (15-100)";
    if (!data.height || data.height < 100 || data.height > 250) newErrors.height = "Please enter a valid height (100-250 cm)";
    if (!data.weight || data.weight < 30 || data.weight > 300) newErrors.weight = "Please enter a valid weight (30-300 kg)";
    if (!data.bodyType) newErrors.bodyType = "Please select your body type";
    if (!data.activityLevel) newErrors.activityLevel = "Please select your activity level";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validate()) {
      onNext();
    }
  };

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {/* Main Form */}
      <div className="md:col-span-2">
        <Card className="p-8 gradient-card shadow-custom-md">
          <h2 className="text-2xl font-bold mb-6">Personal Information</h2>
          
          <div className="space-y-6">
            {/* Gender */}
            <div>
              <Label className="mb-3 block">Gender</Label>
              <RadioGroup
                value={data.gender}
                onValueChange={(value: any) => updateData({ gender: value })}
                className="flex gap-4"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="male" id="male" />
                  <Label htmlFor="male" className="cursor-pointer">Male</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="female" id="female" />
                  <Label htmlFor="female" className="cursor-pointer">Female</Label>
                </div>
                {/* <div className="flex items-center space-x-2">
                  <RadioGroupItem value="other" id="other" />
                  <Label htmlFor="other" className="cursor-pointer">Other</Label>
                </div> */}
              </RadioGroup>
              {errors.gender && <p className="text-destructive text-sm mt-1">{errors.gender}</p>}
            </div>

            {/* Age */}
            <div>
              <Label htmlFor="age">Age (years)</Label>
              <Input
                id="age"
                type="number"
                value={data.age || ""}
                onChange={(e) => updateData({ age: parseInt(e.target.value) })}
                placeholder="25"
                className="mt-2"
              />
              {errors.age && <p className="text-destructive text-sm mt-1">{errors.age}</p>}
            </div>

            {/* Height */}
            <div>
              <Label htmlFor="height">Height (cm)</Label>
              <Input
                id="height"
                type="number"
                value={data.height || ""}
                onChange={(e) => updateData({ height: parseInt(e.target.value) })}
                placeholder="175"
                className="mt-2"
              />
              {errors.height && <p className="text-destructive text-sm mt-1">{errors.height}</p>}
            </div>

            {/* Weight */}
            <div>
              <Label htmlFor="weight">Current Weight (kg)</Label>
              <Input
                id="weight"
                type="number"
                value={data.weight || ""}
                onChange={(e) => updateData({ weight: parseInt(e.target.value) })}
                placeholder="70"
                className="mt-2"
              />
              {errors.weight && <p className="text-destructive text-sm mt-1">{errors.weight}</p>}
            </div>

            {/* Body Type */}
            <div>
              <Label className="mb-3 block">Body Type</Label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {bodyTypes.map((type) => (
                  <button
                    key={type.value}
                    type="button"
                    onClick={() => updateData({ bodyType: type.value as any })}
                    className={`
                      p-4 rounded-xl border-2 text-left transition-smooth
                      ${
                        data.bodyType === type.value
                          ? "border-primary bg-primary-light shadow-custom-sm"
                          : "border-border hover:border-primary/50"
                      }
                    `}
                  >
                    <div className="font-semibold mb-1">{type.label}</div>
                    <div className="text-sm text-muted-foreground">
                      {type.description}
                    </div>
                  </button>
                ))}
              </div>
              {errors.bodyType && <p className="text-destructive text-sm mt-1">{errors.bodyType}</p>}
            </div>

            {/* Activity Level */}
            <div>
              <Label htmlFor="activity">Physical Activity Level</Label>
              <Select
                value={data.activityLevel}
                onValueChange={(value) => updateData({ activityLevel: value })}
              >
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Select activity level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sedentary">Sedentary (little to no exercise)</SelectItem>
                  <SelectItem value="light">Light (exercise 1-3 days/week)</SelectItem>
                  <SelectItem value="moderate">Moderate (exercise 3-5 days/week)</SelectItem>
                  <SelectItem value="active">Active (exercise 6-7 days/week)</SelectItem>
                  <SelectItem value="very_active">Very Active (physical job + exercise)</SelectItem>
                </SelectContent>
              </Select>
              {errors.activityLevel && <p className="text-destructive text-sm mt-1">{errors.activityLevel}</p>}
            </div>
          </div>

          <Button
            onClick={handleNext}
            className="w-full mt-8 gradient-primary text-primary-foreground"
            size="lg"
          >
            Continue
          </Button>
        </Card>
      </div>

      {/* Sidebar - BMR Display */}
      <div className="md:col-span-1">
        <Card className="p-6 gradient-card shadow-custom-md sticky top-6">
          <div className="flex items-center gap-2 mb-4">
            <Activity className="h-5 w-5 text-primary" />
            <h3 className="font-semibold">Your Metabolism</h3>
          </div>
          
          <div className="space-y-4">
            <div>
              <div className="text-sm text-muted-foreground mb-1">Basal Metabolic Rate</div>
              <div className="text-3xl font-bold text-primary">
                {calculateBMR() || "—"}
              </div>
              <div className="text-xs text-muted-foreground mt-1">calories/day</div>
            </div>
            
            <div className="h-px bg-border" />
            
            <div>
              <div className="text-sm text-muted-foreground mb-1">Maintenance Calories</div>
              <div className="text-3xl font-bold text-accent-warm">
                {calculateMaintenanceCalories() || "—"}
              </div>
              <div className="text-xs text-muted-foreground mt-1">calories/day</div>
            </div>
            
            <div className="text-xs text-muted-foreground pt-2">
              These estimates are based on your inputs and will be used to create your personalized diet plan.
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default PersonalDataStep;
