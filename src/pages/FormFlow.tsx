import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PersonalDataStep from "../components/form-steps/PersonalDataStep";
import GoalSelectionStep from "../components/form-steps/GoalSelectionStep";
import RegionStep from "../components/form-steps/RegionStep";
import CurrentDietStep from "../components/form-steps/CurrentDietStep";
import FoodPoolStep from "../components/form-steps/FoodPoolStep";
import ReviewStep from "../components/form-steps/ReviewStep";
import ProgressIndicator from "../components/ProgressIndicator";

export interface FormData {
  // Step 1: Personal Data
  gender?: "male" | "female" | "other";
  age?: number;
  height?: number;
  weight?: number;
  bodyType?: "ectomorph" | "endomorph" | "mesomorph";
  activityLevel?: string;
  
  // Step 2: Goals
  goal?: "bulking" | "cutting" | "lean-bulking";
  calorieDelta?: number;
  macroPreference?: string;
  mealFrequency?: number;
  
  // Step 3: Region
  country?: string;
  state?: string;
  dietaryPreferences?: string[];
  
  // Step 4: Current Diet (optional)
  currentDiet?: {
    breakfast?: string;
    lunch?: string;
    dinner?: string;
    snacks?: string;
    [key: string]: string | undefined; // for flexibility, e.g. "brunch", "late night", etc.
  };
  currentDietStructured?: any[];
  
  // Step 5: Food Pool (optional)
  foodPool?: string
}

const FormFlow = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({});

  const totalSteps = 6;

  const updateFormData = (data: Partial<FormData>) => {
    setFormData((prev) => ({ ...prev, ...data }));
  };

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      // Final submit
      navigate("/results", { state: { formData } });
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <PersonalDataStep
            data={formData}
            updateData={updateFormData}
            onNext={nextStep}
          />
        );
      case 2:
        return (
          <GoalSelectionStep
            data={formData}
            updateData={updateFormData}
            onNext={nextStep}
            onBack={prevStep}
          />
        );
      case 3:
        return (
          <RegionStep
            data={formData}
            updateData={updateFormData}
            onNext={nextStep}
            onBack={prevStep}
          />
        );
      case 4:
        return (
          <CurrentDietStep
            data={formData}
            updateData={updateFormData}
            onNext={nextStep}
            onBack={prevStep}
          />
        );
      case 5:
        return (
          <FoodPoolStep
            data={formData}
            updateData={updateFormData}
            onNext={nextStep}
            onBack={prevStep}
          />
        );
      case 6:
        return (
          <ReviewStep
            data={formData}
            onSubmit={nextStep}
            onBack={prevStep}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen gradient-hero py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <ProgressIndicator currentStep={currentStep} totalSteps={totalSteps} />
        <div className="mt-8">{renderStep()}</div>
      </div>
    </div>
  );
};

export default FormFlow;
