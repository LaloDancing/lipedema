import { Progress } from "@/components/ui/progress";

type QuizProgressProps = {
  current: number;
  total: number;
};

export function QuizProgress({ current, total }: QuizProgressProps) {
  const value = (current / total) * 100;
  return (
    <div>
      <p className="text-center text-sm text-muted-foreground mb-2">
        Paso {current} de {total}
      </p>
      <Progress value={value} className="w-full h-2 bg-accent" />
    </div>
  );
}
