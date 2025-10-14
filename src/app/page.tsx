"use client";
import { useState } from 'react';
import { QuizProgress } from '@/components/quiz/quiz-progress';
import { QuizPhase } from '@/components/quiz/quiz-phase';

export default function Home() {
  const [step, setStep] = useState(1);
  const totalSteps = 17;

  const handleNextStep = () => {
    if (step < totalSteps) {
      setStep(prev => prev + 1);
    } else {
      // On the last step, the button is a link, so this won't be called
      // but as a fallback, we can redirect.
      window.location.href = 'https://pay.hotmart.com/F102380616C';
    }
  };

  const handleStart = () => {
    setStep(2);
  }

  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center p-2 md:p-4 font-body">
      <div className="w-full max-w-2xl mx-auto flex flex-col items-center">
        {step > 1 && step < totalSteps && (
          <div className="w-full mb-6 md:mb-8">
            <QuizProgress current={step -1} total={totalSteps - 1} />
          </div>
        )}
        <div key={step} className="w-full animate-fade-in">
          <QuizPhase step={step} onNext={handleNextStep} onStart={handleStart} />
        </div>
      </div>
    </main>
  );
}
