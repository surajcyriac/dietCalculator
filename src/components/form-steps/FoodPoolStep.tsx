import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Info } from "lucide-react";
import { FormData } from "@/pages/FormFlow";

interface FoodPoolStepProps {
  data: FormData;
  updateData: (data: Partial<FormData>) => void;
  onNext: () => void;
  onBack: () => void;
}

const FoodPoolStep = ({ data, updateData, onNext, onBack }: FoodPoolStepProps) => {
  return (
    <Card className="p-8 gradient-card shadow-custom-md max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-2">Food Pool (Optional)</h2>
      <p className="text-muted-foreground mb-6">
        Specify available foods to restrict diet generation to only these items
      </p>

      <div className="bg-primary-light p-4 rounded-lg mb-6 flex gap-3">
        <Info className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
        <p className="text-sm">
          This advanced feature is optional. If you have specific foods you want to use,
          you can list them here and the AI will only use these items in your diet plan.
        </p>
      </div>

      <div className="bg-muted/50 p-12 rounded-lg text-center">
        <p className="text-muted-foreground mb-4">
          Food pool entry feature coming soon. This will allow you to specify exactly
          which foods the AI should use when generating your diet plan.
        </p>
        <p className="text-sm text-muted-foreground">
          For now, the AI will generate a diverse diet plan based on your region and
          dietary preferences.
        </p>
      </div>

      <div className="flex gap-4 mt-8">
        <Button onClick={onBack} variant="outline" size="lg" className="flex-1">
          Back
        </Button>
        <Button
          onClick={onNext}
          className="flex-1 gradient-primary text-primary-foreground"
          size="lg"
        >
          Skip This Step
        </Button>
      </div>
    </Card>
  );
};

export default FoodPoolStep;
