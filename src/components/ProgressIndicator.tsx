import { Check } from "lucide-react";

interface ProgressIndicatorProps {
  currentStep: number;
  totalSteps: number;
}

const stepNames = [
  "Personal Info",
  "Goals",
  "Region",
  "Current Diet",
  "Food Pool",
  "Review",
];

const ProgressIndicator = ({ currentStep, totalSteps }: ProgressIndicatorProps) => {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-2">
        {Array.from({ length: totalSteps }).map((_, index) => {
          const stepNumber = index + 1;
          const isCompleted = stepNumber < currentStep;
          const isCurrent = stepNumber === currentStep;

          return (
            <div key={stepNumber} className="flex items-center flex-1">
              <div className="flex flex-col items-center">
                <div
                  className={`
                    w-10 h-10 rounded-full flex items-center justify-center
                    font-semibold transition-smooth
                    ${
                      isCompleted
                        ? "bg-primary text-primary-foreground shadow-glow"
                        : isCurrent
                        ? "bg-primary text-primary-foreground ring-4 ring-primary-light"
                        : "bg-muted text-muted-foreground"
                    }
                  `}
                >
                  {isCompleted ? (
                    <Check className="h-5 w-5" />
                  ) : (
                    stepNumber
                  )}
                </div>
                <div
                  className={`
                    text-xs mt-2 font-medium transition-smooth hidden sm:block
                    ${isCurrent ? "text-foreground" : "text-muted-foreground"}
                  `}
                >
                  {stepNames[index]}
                </div>
              </div>
              {index < totalSteps - 1 && (
                <div
                  className={`
                    flex-1 h-1 mx-2 rounded-full transition-smooth
                    ${isCompleted ? "bg-primary" : "bg-muted"}
                  `}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProgressIndicator;
