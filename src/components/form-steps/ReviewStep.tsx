import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FormData } from "@/pages/FormFlow";
import { Sparkles, User, Target, MapPin, Utensils,Banana,CookingPot  } from "lucide-react";

interface ReviewStepProps {
  data: FormData;
  onSubmit: () => void;
  onBack: () => void;
}

const ReviewStep = ({ data, onSubmit, onBack }: ReviewStepProps) => {
  const calculateMaintenanceCalories = () => {
    if (!data.weight || !data.height || !data.age || !data.gender) return 0;
    
    const weightKg = data.weight;
    const heightCm = data.height;
    const age = data.age;
    
    let bmr;
    if (data.gender === "male") {
      bmr = 10 * weightKg + 6.25 * heightCm - 5 * age + 5;
    } else {
      bmr = 10 * weightKg + 6.25 * heightCm - 5 * age - 161;
    }
    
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

  return (
    <div className="max-w-4xl mx-auto">
      <Card className="p-8 gradient-card shadow-custom-md mb-6">
        <h2 className="text-2xl font-bold mb-2">Review Your Information</h2>
        <p className="text-muted-foreground mb-8">
          Please review your details before generating your personalized diet plan
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Personal Details */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-primary mb-3">
              <User className="h-5 w-5" />
              <h3 className="font-semibold">Personal Details</h3>
            </div>
            <div className="space-y-2 pl-7">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Gender:</span>
                <span className="font-medium capitalize">{data.gender}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Age:</span>
                <span className="font-medium">{data.age} years</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Height:</span>
                <span className="font-medium">{data.height} cm</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Weight:</span>
                <span className="font-medium">{data.weight} kg</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Body Type:</span>
                <span className="font-medium capitalize">{data.bodyType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Activity:</span>
                <span className="font-medium capitalize">
                  {data.activityLevel?.replace("_", " ")}
                </span>
              </div>
            </div>
          </div>

          {/* Goal Details */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-primary mb-3">
              <Target className="h-5 w-5" />
              <h3 className="font-semibold">Fitness Goal</h3>
            </div>
            <div className="space-y-2 pl-7">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Goal:</span>
                <span className="font-medium capitalize">
                  {data.goal?.replace("-", " ")}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Calorie Delta:</span>
                <span className="font-medium">{data.calorieDelta} cal/day</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Macro Split:</span>
                <span className="font-medium capitalize">
                  {data.macroPreference?.replace("-", " ")}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Meals/Day:</span>
                <span className="font-medium">{data.mealFrequency}</span>
              </div>
            </div>
          </div>

          {/* Region & Diet */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-primary mb-3">
              <MapPin className="h-5 w-5" />
              <h3 className="font-semibold">Location</h3>
            </div>
            <div className="space-y-2 pl-7">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Country:</span>
                <span className="font-medium capitalize">{data.country}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">State:</span>
                <span className="font-medium capitalize">{data.state}</span>
              </div>
            </div>
          </div>

          {/* Dietary Preferences */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-primary mb-3">
              <Utensils className="h-5 w-5" />
              <h3 className="font-semibold">Dietary Preferences</h3>
            </div>
            <div className="pl-7">
              <div className="flex flex-wrap gap-2">
                {data.dietaryPreferences?.map((pref) => (
                  <span
                    key={pref}
                    className="px-3 py-1 bg-primary-light text-primary text-sm rounded-full font-medium"
                  >
                    {pref.charAt(0).toUpperCase() + pref.slice(1).replace("-", " ")}
                  </span>
                ))}
              </div>
            </div>
          </div>
      {/* current Diet */}
      {data.currentDiet && (
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-primary mb-3">
            <Banana className="h-5 w-5" />
            <h3 className="font-semibold">Current Diet</h3>
          </div>
          <div className="space-y-2 pl-7">
            <div className="flex justify-between">
              <span className="text-muted-foreground mr-2">Breakfast:</span>
              <span className="font-medium capitalize">{data.currentDiet.breakfast}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground mr-2">Lunch:</span>
              <span className="font-medium capitalize">{data.currentDiet.lunch}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground mr-2">Dinner:</span>
              <span className="font-medium capitalize">{data.currentDiet.dinner}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground mr-2">Snacks:</span>
              <span className="font-medium capitalize ">{data.currentDiet.snacks}</span>
            </div>
          </div>
        </div>
      )}
      {/*  Diet preferences */}
      {data.foodPool && (
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-primary mb-3">
            <CookingPot  className="h-5 w-5" />
            <h3 className="font-semibold">Avaliable food items</h3>
          </div>
          <div className="space-y-2 pl-7">
            <div className="flex justify-between">
              <span className="text-muted-foreground mr-2">Items:</span>
              <span className="font-medium capitalize">{data.foodPool}</span>
            </div>
            {/* <div className="flex justify-between">
              <span className="text-muted-foreground">Lunch:</span>
              <span className="font-medium capitalize">{data.currentDiet.lunch}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Dinner:</span>
              <span className="font-medium capitalize">{data.currentDiet.dinner}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Snacks:</span>
              <span className="font-medium capitalize">{data.currentDiet.snacks}</span>
            </div> */}
          </div>
        </div>
      )}
        </div>

        {/* Calculated Metrics */}
        <div className="mt-8 p-6   bg-primary-light text-primary rounded-xl   shadow-xl ">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-sm opacity-90 mb-1">Maintenance</div>
              <div className="text-2xl font-bold">
                {calculateMaintenanceCalories()}
              </div>
              <div className="text-xs opacity-75">cal/day</div>
            </div>
            <div>
              <div className="text-sm opacity-90 mb-1">Target</div>
              <div className="text-2xl font-bold">
                {data.goal === "cutting"
                  ? calculateMaintenanceCalories() - (data.calorieDelta || 0)
                  : calculateMaintenanceCalories() + (data.calorieDelta || 0)}
              </div>
              <div className="text-xs opacity-75">cal/day</div>
            </div>
            <div>
              <div className="text-sm opacity-90 mb-1">Meals</div>
              <div className="text-2xl font-bold">{data.mealFrequency}</div>
              <div className="text-xs opacity-75">per day</div>
            </div>
            <div>
              <div className="text-sm opacity-90 mb-1">Goal</div>
              <div className="text-2xl font-bold capitalize">
                {data.goal?.split("-")[0]}
              </div>
              <div className="text-xs opacity-75">phase</div>
            </div>
          </div>
        </div>

        {/* {data.currentDiet && (
          <div className="mt-6 p-4 bg-muted/50 rounded-lg">
            <div className="text-sm font-medium mb-2">Current Diet Notes:</div>
            <div className="text-sm text-muted-foreground whitespace-pre-wrap">
              {typeof data.currentDiet === "string"
                ? data.currentDiet.slice(0, 200)
                : JSON.stringify(data.currentDiet).slice(0, 200)}
              {(typeof data.currentDiet === "string"
                ? data.currentDiet.length
                : JSON.stringify(data.currentDiet).length) > 200 && "..."}
            </div>
          </div>
        )} */}
      </Card>

      <div className="flex gap-4">
        <Button onClick={onBack} variant="outline" size="lg" className="flex-1">
          Back
        </Button>
        <Button
          onClick={onSubmit}
          className="flex-1 gradient-primary text-primary-foreground gap-2"
          size="lg"
        >
          <Sparkles className="h-5 w-5" />
          Generate My Diet with AI
        </Button>
      </div>
    </div>
  );
};

export default ReviewStep;
