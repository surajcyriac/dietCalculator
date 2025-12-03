import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FormData } from "@/pages/FormFlow";
import { TrendingUp, TrendingDown, Activity } from "lucide-react";

interface GoalSelectionStepProps {
  data: FormData;
  updateData: (data: Partial<FormData>) => void;
  onNext: () => void;
  onBack: () => void;
}

const goals = [
  {
    value: "bulking",
    label: "Bulking",
    icon: TrendingUp,
    description: "Maximize muscle growth with a calorie surplus ( weightgain )",
    color: "text-accent-warm",
  },
  {
    value: "cutting",
    label: "Cutting",
    icon: TrendingDown,
    description: "Reduce body fat while preserving muscle ( weightloss )",
    color: "text-primary",
  },
  {
    value: "lean-bulking",
    label: "Lean Bulking",
    icon: Activity,
    description: "Build muscle with minimal fat gain",
    color: "text-primary-glow",
  },
];

const GoalSelectionStep = ({
  data,
  updateData,
  onNext,
  onBack,
}: GoalSelectionStepProps) => {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    
    if (!data.goal) newErrors.goal = "Please select your fitness goal";
    if (!data.macroPreference) newErrors.macroPreference = "Please select a macro preference";
    if (!data.mealFrequency) newErrors.mealFrequency = "Please select meal frequency";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validate()) {
      onNext();
    }
  };

  return (
    <Card className="p-8 gradient-card shadow-custom-md max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-2">Your Fitness Goal</h2>
      <p className="text-muted-foreground mb-6">
        Choose your primary objective to customize your nutrition plan
      </p>

      <div className="space-y-8">
        {/* Goal Selection */}
        <div>
          <Label className="mb-4 block">Select Your Goal</Label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {goals.map((goal) => {
              const Icon = goal.icon;
              return (
                <button
                  key={goal.value}
                  type="button"
                  onClick={() => updateData({ goal: goal.value as any })}
                  className={`
                    p-6 rounded-2xl border-2 text-center transition-smooth
                    ${
                      data.goal === goal.value
                        ? "border-primary bg-primary-light shadow-custom-md scale-105"
                        : "border-border hover:border-primary/50 hover:shadow-custom-sm"
                    }
                  `}
                >
                  <Icon className={`h-10 w-10 mx-auto mb-3 ${goal.color}`} />
                  <div className="font-semibold text-lg mb-2">{goal.label}</div>
                  <div className="text-sm text-muted-foreground">
                    {goal.description}
                  </div>
                </button>
              );
            })}
          </div>
          {errors.goal && <p className="text-destructive text-sm mt-2">{errors.goal}</p>}
        </div>

        {/* Calorie Delta Slider */}
        {data.goal && (
          <div>
            <div className="flex items-center justify-between mb-3">
              <Label>
                {data.goal === "cutting" ? "Calorie Deficit" : "Calorie Surplus"}
              </Label>
              <span className="font-semibold text-primary">
                {data.calorieDelta || 300} calories/day
              </span>
            </div>
            <Slider
              value={[data.calorieDelta || 300]}
              onValueChange={(value) => updateData({ calorieDelta: value[0] })}
              min={100}
              max={1000}
              step={10}
              className="mb-2"
            />
            <p className="text-xs text-muted-foreground">
              {data.goal === "cutting"
                ? "A moderate deficit helps preserve muscle while losing fat"
                : "A controlled surplus minimizes fat gain while building muscle"}
            </p>
          </div>
        )}

        {/* Macro Preference */}
        <div>
          <Label htmlFor="macro">Macro Distribution Preference</Label>
          <Select
            value={data.macroPreference}
            onValueChange={(value) => updateData({ macroPreference: value })}
          >
            <SelectTrigger className="mt-2">
              <SelectValue placeholder="Select macro split" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="high-protein">High Protein (40/30/30)</SelectItem>
              <SelectItem value="balanced">Balanced (30/40/30)</SelectItem>
              <SelectItem value="low-carb">Low Carb (40/20/40)</SelectItem>
              <SelectItem value="moderate-carb">Moderate Carb (35/35/30)</SelectItem>
            </SelectContent>
          </Select>
          {errors.macroPreference && <p className="text-destructive text-sm mt-1">{errors.macroPreference}</p>}
        </div>

        {/* Meal Frequency */}
        <div>
          <Label htmlFor="meals">Meal Frequency</Label>
          <Select
            value={data.mealFrequency?.toString()}
            onValueChange={(value) => updateData({ mealFrequency: parseInt(value) })}
          >
            <SelectTrigger className="mt-2">
              <SelectValue placeholder="How many meals per day?" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="3">3 meals/day</SelectItem>
              <SelectItem value="4">4 meals/day</SelectItem>
              <SelectItem value="5">5 meals/day</SelectItem>
              <SelectItem value="6">6 meals/day</SelectItem>
            </SelectContent>
          </Select>
          {errors.mealFrequency && <p className="text-destructive text-sm mt-1">{errors.mealFrequency}</p>}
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

export default GoalSelectionStep;
