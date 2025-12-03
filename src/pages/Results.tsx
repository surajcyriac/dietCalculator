import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Download, RefreshCw, Edit, TrendingUp } from "lucide-react";
import { FormData } from "./FormFlow";

const Results = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const formData = location.state?.formData as FormData;

  // Mock AI-generated diet data
  const dietPlan = {
    dailyCalories: 2500,
    protein: 180,
    carbs: 280,
    fats: 75,
    meals: [
      {
        name: "Breakfast",
        time: "8:00 AM",
        calories: 550,
        items: [
          { food: "Oatmeal", weight: 80, protein: 10, carbs: 52, fats: 5 },
          { food: "Banana", weight: 120, protein: 1, carbs: 27, fats: 0 },
          { food: "Almonds", weight: 30, protein: 6, carbs: 6, fats: 14 },
        ],
      },
      {
        name: "Mid-Morning Snack",
        time: "11:00 AM",
        calories: 300,
        items: [
          { food: "Greek Yogurt", weight: 200, protein: 20, carbs: 12, fats: 10 },
        ],
      },
      {
        name: "Lunch",
        time: "1:00 PM",
        calories: 700,
        items: [
          { food: "Grilled Chicken", weight: 150, protein: 45, carbs: 0, fats: 8 },
          { food: "Brown Rice", weight: 100, protein: 7, carbs: 77, fats: 2 },
          { food: "Mixed Vegetables", weight: 150, protein: 4, carbs: 20, fats: 1 },
        ],
      },
      {
        name: "Pre-Workout Snack",
        time: "4:00 PM",
        calories: 250,
        items: [
          { food: "Whole Wheat Toast", weight: 60, protein: 6, carbs: 30, fats: 2 },
          { food: "Peanut Butter", weight: 20, protein: 5, carbs: 4, fats: 8 },
        ],
      },
      {
        name: "Dinner",
        time: "7:30 PM",
        calories: 600,
        items: [
          { food: "Salmon", weight: 150, protein: 35, carbs: 0, fats: 15 },
          { food: "Quinoa", weight: 80, protein: 12, carbs: 58, fats: 6 },
          { food: "Broccoli", weight: 150, protein: 5, carbs: 11, fats: 1 },
        ],
      },
      {
        name: "Evening Snack",
        time: "9:30 PM",
        calories: 100,
        items: [
          { food: "Cottage Cheese", weight: 100, protein: 11, carbs: 4, fats: 4 },
        ],
      },
    ],
  };

  const handleDownloadPDF = () => {
    // Implement PDF download
    console.log("Downloading PDF...");
  };

  const handleRegenerate = () => {
    // Implement regeneration
    console.log("Regenerating diet...");
  };

  const handleEditInputs = () => {
    navigate("/form");
  };

  return (
    <div className="min-h-screen gradient-hero py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-3">Your Personalized Diet Plan</h1>
          <p className="text-muted-foreground text-lg">
            AI-crafted specifically for your {formData?.goal} goal
          </p>
        </div>

        {/* Daily Target Summary */}
        <Card className="p-6 mb-8 gradient-card shadow-custom-md">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-1">
                {dietPlan.dailyCalories}
              </div>
              <div className="text-sm text-muted-foreground">Daily Calories</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-accent-warm mb-1">
                {dietPlan.protein}g
              </div>
              <div className="text-sm text-muted-foreground">Protein</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-glow mb-1">
                {dietPlan.carbs}g
              </div>
              <div className="text-sm text-muted-foreground">Carbs</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-secondary-foreground mb-1">
                {dietPlan.fats}g
              </div>
              <div className="text-sm text-muted-foreground">Fats</div>
            </div>
          </div>
        </Card>

        {/* Meals */}
        <div className="space-y-6 mb-8">
          {dietPlan.meals.map((meal, index) => (
            <Card key={index} className="p-6 gradient-card shadow-custom-sm transition-smooth hover:shadow-custom-md">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-xl font-semibold">{meal.name}</h3>
                  <p className="text-sm text-muted-foreground">{meal.time}</p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-primary">
                    {meal.calories}
                  </div>
                  <div className="text-xs text-muted-foreground">calories</div>
                </div>
              </div>
              <div className="space-y-3">
                {meal.items.map((item, itemIndex) => (
                  <div
                    key={itemIndex}
                    className="flex items-center justify-between p-3 bg-muted/50 rounded-xl"
                  >
                    <div>
                      <div className="font-medium">{item.food}</div>
                      <div className="text-sm text-muted-foreground">
                        {item.weight}g
                      </div>
                    </div>
                    <div className="flex gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">P:</span>{" "}
                        <span className="font-medium">{item.protein}g</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">C:</span>{" "}
                        <span className="font-medium">{item.carbs}g</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">F:</span>{" "}
                        <span className="font-medium">{item.fats}g</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4 justify-center">
          <Button
            onClick={handleRegenerate}
            variant="outline"
            size="lg"
            className="gap-2"
          >
            <RefreshCw className="h-5 w-5" />
            Regenerate
          </Button>
          <Button
            onClick={handleDownloadPDF}
            size="lg"
            className="gap-2 gradient-primary text-primary-foreground"
          >
            <Download className="h-5 w-5" />
            Download as PDF
          </Button>
          <Button
            onClick={handleEditInputs}
            variant="outline"
            size="lg"
            className="gap-2"
          >
            <Edit className="h-5 w-5" />
            Edit Inputs
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Results;
