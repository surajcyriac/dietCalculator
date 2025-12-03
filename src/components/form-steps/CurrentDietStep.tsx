import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FormData } from "@/pages/FormFlow";
import { Info } from "lucide-react";

interface CurrentDietStepProps {
  data: FormData;
  updateData: (data: Partial<FormData>) => void;
  onNext: () => void;
  onBack: () => void;
}

const CurrentDietStep = ({ data, updateData, onNext, onBack }: CurrentDietStepProps) => {
  return (
    <Card className="p-8 gradient-card shadow-custom-md max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-2">Current Diet (Optional)</h2>
      <p className="text-muted-foreground mb-6">
        Share your current eating habits to help us create a more personalized plan
      </p>

      <div className="bg-primary-light p-4 rounded-lg mb-6 flex gap-3">
        <Info className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
        <p className="text-sm">
          This step is optional. Providing your current diet helps the AI understand
          your preferences and create a more tailored plan, but you can skip it if you prefer.
        </p>
      </div>

      <Tabs defaultValue="text" className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-6">
          <TabsTrigger value="text">Text Description</TabsTrigger>
          <TabsTrigger value="structured">Structured Entry</TabsTrigger>
        </TabsList>

        <TabsContent value="text" className="space-y-4">
          <div>
            <Label htmlFor="diet-text">Describe your typical daily diet</Label>
            <Textarea
              id="diet-text"
              value={data.currentDietText || ""}
              onChange={(e) => updateData({ currentDietText: e.target.value })}
              placeholder="Example:&#10;Breakfast: Oats with milk and banana&#10;Mid-morning: Protein shake&#10;Lunch: Chicken breast with rice and vegetables&#10;Evening snack: Fruits and nuts&#10;Dinner: Fish with quinoa and salad"
              className="mt-2 min-h-[200px] font-mono text-sm"
            />
            <p className="text-xs text-muted-foreground mt-2">
              Describe what you typically eat in a day, including meal times if possible
            </p>
          </div>
        </TabsContent>

        <TabsContent value="structured" className="space-y-4">
          <div className="bg-muted/50 p-6 rounded-lg text-center">
            <p className="text-muted-foreground">
              Structured meal entry feature coming soon. For now, please use the text
              description tab to share your current diet.
            </p>
          </div>
        </TabsContent>
      </Tabs>

      <div className="flex gap-4 mt-8">
        <Button onClick={onBack} variant="outline" size="lg" className="flex-1">
          Back
        </Button>
        <Button
          onClick={onNext}
          className="flex-1 gradient-primary text-primary-foreground"
          size="lg"
        >
          {data.currentDietText ? "Continue" : "Skip This Step"}
        </Button>
      </div>
    </Card>
  );
};

export default CurrentDietStep;
