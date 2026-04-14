import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Download, RefreshCw, Edit, TrendingUp, Loader2 } from "lucide-react";
import { FormData } from "./FormFlow";
import { dietFindAPI } from "../services/allAPI";
import { log } from "console";

const Results = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const formData = location.state?.formData as FormData;

  const [dietPlan, setDietPlan] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchDietPlan = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await dietFindAPI(formData);
      if (response && response.status === 200) {
        setDietPlan(response.data);
      } else {
        setError(response?.response?.data?.error || "Failed to generate diet plan. Please try again.");
      }
    } catch (err) {
      console.error(err);
      setError("An error occurred while connecting to the server.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!formData) {
      navigate('/form');
    } else {
      fetchDietPlan();
    }
  }, [formData, navigate]);

  const handleDownloadPDF = () => {
    // Implement PDF download
    console.log("Downloading PDF...");
  };

  const handleRegenerate = () => {
    console.log(formData);
    fetchDietPlan();
  };

  const handleEditInputs = () => {
    navigate("/form");
  };

  if (isLoading) {
    return (
      <div className="min-h-screen gradient-hero py-12 px-4 flex flex-col items-center justify-center">
        <Loader2 className="w-12 h-12 animate-spin text-primary mb-4" />
        <h2 className="text-2xl font-semibold">AI is analyzing your profile...</h2>
        <p className="text-muted-foreground mt-2">Crafting your perfect diet plan.</p>
      </div>
    );
  }

  if (error || !dietPlan) {
    return (
      <div className="min-h-screen gradient-hero py-12 px-4 flex flex-col items-center justify-center text-center">
        <h2 className="text-2xl font-semibold text-destructive mb-4">Error</h2>
        <p className="text-muted-foreground mb-6 max-w-md">{error || "Something went wrong."}</p>
        <Button onClick={() => navigate("/form")}>Go Back</Button>
      </div>
    );
  }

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
