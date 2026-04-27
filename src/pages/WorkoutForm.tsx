import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { ArrowLeft, Loader2, Dumbbell, Target, Activity, Flame } from "lucide-react";
import { workoutFindAPI } from "../services/allAPI";
import { Link } from "react-router-dom";

export interface WorkoutFormData {
  goal: string;
  experienceLevel: string;
  daysPerWeek: string;
  cardioPreference: string;
}

const WorkoutForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<WorkoutFormData>({
    goal: "Hypertrophy and Strength",
    experienceLevel: "Intermediate",
    daysPerWeek: "4",
    cardioPreference: "Moderate cardio",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const response = await workoutFindAPI(formData);
      if (response && response.status === 200) {
        // Navigate to WorkoutPlan with the generated JSON data
        navigate("/workout", { state: { workoutData: response.data } });
      } else {
        setError(response?.response?.data?.error || "Failed to generate workout plan. Please try again.");
      }
    } catch (err: any) {
      console.error(err);
      setError("An error occurred while connecting to the server.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (field: keyof WorkoutFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen py-12 px-4 text-white" style={{ backgroundColor: '#3b2629' }}>
      <div className="max-w-3xl mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 hover:opacity-80 transition-opacity mb-8 text-white">
          <ArrowLeft className="h-5 w-5" />
          <span className="font-semibold">Back to App</span>
        </Link>
        
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-500/20 mb-4">
            <Dumbbell className="h-8 w-8 text-red-500" />
          </div>
          <h1 className="text-4xl font-bold mb-4">Customize Your Workout</h1>
          <p className="text-gray-400 text-lg">
            Tell us about your fitness goals and we'll generate a personalized, science-based plan.
          </p>
        </div>

        <Card className="p-8 border-[#333] shadow-2xl" style={{ backgroundColor: '#1e1e1e', color: 'white' }}>
          <form onSubmit={handleSubmit} className="space-y-8">
            
            {error && (
              <div className="p-4 bg-red-500/20 border border-red-500/50 rounded-xl text-red-400">
                {error}
              </div>
            )}

            {/* Goal */}
            <div className="space-y-3">
              <label className="text-lg font-semibold flex items-center gap-2">
                <Target className="w-5 h-5 text-red-500" />
                Primary Goal
              </label>
              <select
                className="w-full p-4 rounded-xl border border-[#333] bg-[#2a2a2a] text-white focus:outline-none focus:ring-2 focus:ring-red-500 transition-all"
                value={formData.goal}
                onChange={(e) => handleChange('goal', e.target.value)}
                required
              >
                <option value="Hypertrophy and Strength">Hypertrophy (Muscle Growth) & Strength</option>
                <option value="Fat Loss and Toning">Fat Loss and Toning</option>
                <option value="Pure Strength">Pure Strength (Powerlifting)</option>
                <option value="Endurance">Endurance & Conditioning</option>
              </select>
            </div>

            {/* Experience Level */}
            <div className="space-y-3">
              <label className="text-lg font-semibold flex items-center gap-2">
                <Activity className="w-5 h-5 text-red-500" />
                Gym Experience Level
              </label>
              <select
                className="w-full p-4 rounded-xl border border-[#333] bg-[#2a2a2a] text-white focus:outline-none focus:ring-2 focus:ring-red-500 transition-all"
                value={formData.experienceLevel}
                onChange={(e) => handleChange('experienceLevel', e.target.value)}
                required
              >
                <option value="Beginner">Beginner (0-1 years)</option>
                <option value="Intermediate">Intermediate (1-3 years)</option>
                <option value="Advanced">Advanced (3+ years)</option>
              </select>
            </div>

            {/* Days per week */}
            <div className="space-y-3">
              <label className="text-lg font-semibold flex items-center gap-2">
                <Dumbbell className="w-5 h-5 text-red-500" />
                Training Days per Week
              </label>
              <select
                className="w-full p-4 rounded-xl border border-[#333] bg-[#2a2a2a] text-white focus:outline-none focus:ring-2 focus:ring-red-500 transition-all"
                value={formData.daysPerWeek}
                onChange={(e) => handleChange('daysPerWeek', e.target.value)}
                required
              >
                <option value="2">2 Days (Full Body)</option>
                <option value="3">3 Days (Push/Pull/Legs or Full Body)</option>
                <option value="4">4 Days (Upper/Lower Split)</option>
                <option value="5">5 Days (Bro Split or PPL/UL)</option>
                <option value="6">6 Days (Push/Pull/Legs x2)</option>
              </select>
            </div>

            {/* Cardio Preference */}
            <div className="space-y-3">
              <label className="text-lg font-semibold flex items-center gap-2">
                <Flame className="w-5 h-5 text-red-500" />
                Cardio Preference
              </label>
              <select
                className="w-full p-4 rounded-xl border border-[#333] bg-[#2a2a2a] text-white focus:outline-none focus:ring-2 focus:ring-red-500 transition-all"
                value={formData.cardioPreference}
                onChange={(e) => handleChange('cardioPreference', e.target.value)}
                required
              >
                <option value="No cardio">No Cardio</option>
                <option value="Light cardio">Light Cardio (Warm-ups / Cool-downs)</option>
                <option value="Moderate cardio">Moderate Cardio (15-30 mins LISS)</option>
                <option value="HIIT">HIIT (High-Intensity Interval Training)</option>
              </select>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full py-6 text-lg font-bold bg-red-600 hover:bg-red-700 text-white border-0 shadow-lg shadow-red-500/20 transition-all"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Forging Plan...
                </span>
              ) : (
                "Generate My Workout Plan"
              )}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default WorkoutForm;
