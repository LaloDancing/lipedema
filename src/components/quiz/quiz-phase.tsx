
"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { quizPhases } from "@/lib/quiz-data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

type QuizPhaseProps = {
  step: number;
  onNext: () => void;
  onStart: () => void;
};

export function QuizPhase({ step, onNext, onStart }: QuizPhaseProps) {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showVideoButton, setShowVideoButton] = useState(false);
  const phaseData = quizPhases[step];

  useEffect(() => {
    setSelectedOption(null);
    setShowVideoButton(false);
  
    const currentPhase = quizPhases[step];
    if (currentPhase?.type === 'analysis') {
      const timer = setTimeout(() => {
        onNext();
      }, 5000);
      return () => clearTimeout(timer);
    }

    if (currentPhase?.type === 'video' && currentPhase.videoDuration) {
        const buttonDelay = (currentPhase.videoDuration - 15) * 1000;
        if (buttonDelay > 0) {
            const timer = setTimeout(() => {
                setShowVideoButton(true);
            }, buttonDelay);
            return () => clearTimeout(timer);
        } else {
             setShowVideoButton(true);
        }
    }
  }, [step, onNext]);

  if (!phaseData) {
    return <div>Fase no encontrada.</div>;
  }

  const handleNextClick = () => {
    if (phaseData.type === 'question' && !selectedOption && phaseData.options) {
      // Optional: show a message to select an option
      return;
    }
    onNext();
  };

  const renderContent = () => {
    switch (phaseData.type) {
      case 'intro':
        const logoImage = PlaceHolderImages.find(img => img.id === 'logo');
        return (
          <Card className="w-full max-w-xl mx-auto shadow-2xl bg-white dark:bg-card rounded-2xl overflow-hidden border-0">
            <CardContent className="p-8 md:p-12 flex flex-col items-center text-center">
              {logoImage && (
                <Image
                  src={logoImage.imageUrl}
                  alt={logoImage.description}
                  width={180}
                  height={60}
                  data-ai-hint={logoImage.imageHint}
                  className="mb-8"
                />
              )}
              <Card className="w-full bg-primary/5 border-2 border-primary/20 p-6 rounded-xl mb-10 shadow-lg">
                <p className="text-lg md:text-xl text-primary-foreground/90 leading-relaxed">{phaseData.text}</p>
              </Card>
              <Button onClick={onStart} size="lg" className="rounded-full shadow-lg px-8 py-5 text-lg md:px-10 md:py-6 md:text-xl font-semibold text-white transform hover:scale-105 transition-transform duration-300">
                {phaseData.buttonText}
              </Button>
            </CardContent>
          </Card>
        );

      case 'question':
        return (
          <div className="flex flex-col items-center text-center max-w-lg mx-auto">
            <h1 className="text-xl md:text-3xl font-bold mb-4">{phaseData.question}</h1>
            {phaseData.subText && <p className="text-base md:text-lg mb-8 text-foreground/80">{phaseData.subText}</p>}
            {phaseData.subQuestion && <h2 className="text-lg md:text-xl font-bold mb-6">{phaseData.subQuestion}</h2>}
            <RadioGroup onValueChange={setSelectedOption} value={selectedOption ?? ""} className="w-full space-y-3 md:space-y-4 mb-8">
              {phaseData.options?.map((option) => (
                <Label
                  key={option.value}
                  htmlFor={option.value}
                  className={`flex items-center p-3 md:p-4 border-2 rounded-lg cursor-pointer transition-all duration-300 ${
                    selectedOption === option.value
                      ? 'bg-primary/10 border-primary shadow-md'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <RadioGroupItem value={option.value} id={option.value} className="mr-3 md:mr-4" />
                  <span className="text-sm md:text-lg text-left">{option.label}</span>
                </Label>
              ))}
            </RadioGroup>
            {phaseData.subQuestion2 && <h2 className="text-lg md:text-xl font-bold mb-6 mt-8">{phaseData.subQuestion2}</h2>}
            {phaseData.options2 && (
                 <RadioGroup onValueChange={setSelectedOption} value={selectedOption ?? ""} className="w-full space-y-3 md:space-y-4 mb-8">
                 {phaseData.options2?.map((option) => (
                   <Label
                     key={option.value}
                     htmlFor={option.value}
                     className={`flex items-center p-3 md:p-4 border-2 rounded-lg cursor-pointer transition-all duration-300 ${
                       selectedOption === option.value
                         ? 'bg-primary/10 border-primary shadow-md'
                         : 'border-border hover:border-primary/50'
                     }`}
                   >
                     <RadioGroupItem value={option.value} id={option.value} className="mr-3 md:mr-4" />
                     <span className="text-sm md:text-lg text-left">{option.label}</span>
                   </Label>
                 ))}
               </RadioGroup>
            )}
            <Button onClick={handleNextClick} size="lg" className="rounded-full shadow-lg px-8 py-5 text-lg md:px-10 md:py-6 md:text-xl font-semibold">
               Continuar <ArrowRight className="ml-2" />
            </Button>
          </div>
        );
    
      case 'analysis':
         return (
          <div className="flex flex-col items-center text-center max-w-lg mx-auto">
            {phaseData.icon && <phaseData.icon className="w-12 h-12 md:w-16 md:h-16 text-primary mb-6 animate-spin" />}
            <p className="text-base md:text-lg mb-8" dangerouslySetInnerHTML={{ __html: phaseData.text ?? ''}}></p>
            <div className="flex items-center space-x-2 text-muted-foreground">
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Generando reporte...</span>
            </div>
          </div>
        );

      case 'video':
        return (
          <div className="flex flex-col items-center text-center max-w-lg mx-auto">
             <Card className="w-full bg-primary/10 border-primary/20 p-3 rounded-lg mb-6 shadow-md">
                <p className="text-base font-semibold text-primary-foreground/90">Haz clic en el botón de play para ver el video</p>
              </Card>
            {phaseData.videoUrl && (
                <div className="w-full max-w-md mx-auto aspect-square mb-6 overflow-hidden rounded-lg shadow-2xl">
                    <iframe src={phaseData.videoUrl} frameBorder="0" allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" referrerPolicy="strict-origin-when-cross-origin" className="w-full h-full"></iframe>
                </div>
            )}
            <p className="text-base md:text-lg mb-8" dangerouslySetInnerHTML={{ __html: phaseData.text ?? ''}}></p>
            {showVideoButton && (
                <Button onClick={onNext} size="lg" className="rounded-full shadow-lg px-8 py-5 text-lg md:px-10 md:py-6 md:text-xl font-semibold animate-fade-in">
                {phaseData.buttonText}
                </Button>
            )}
          </div>
        );

      case 'urgency':
        return (
          <div className="flex flex-col items-center text-center max-w-lg mx-auto">
            {phaseData.icon && <phaseData.icon className="w-12 h-12 md:w-16 md:h-16 text-destructive mb-4" />}
             <div className="w-full bg-destructive/5 border border-destructive/20 rounded-lg p-6 mb-6 space-y-4">
                {phaseData.riskFactors?.map(factor => (
                    <div key={factor.label}>
                        <div className="flex justify-between items-center mb-1">
                            <span className="text-sm font-medium text-foreground/80">{factor.label}</span>
                            <span className={`text-sm font-bold ${factor.value > 90 ? 'text-red-600' : factor.value > 80 ? 'text-orange-500' : 'text-yellow-500'}`}>{factor.value}%</span>
                        </div>
                        <Progress value={factor.value} className="h-2.5 [&>div]:bg-destructive" />
                    </div>
                ))}
            </div>
            <p className="text-base md:text-lg mb-6" dangerouslySetInnerHTML={{ __html: phaseData.text ?? ''}}></p>
            {phaseData.imageUrl && (
              <Image src={phaseData.imageUrl} alt={phaseData.imageAlt || ""} width={400} height={300} className="rounded-lg shadow-lg object-cover w-full h-auto mb-6" />
            )}
            <Button onClick={onNext} size="lg" variant="destructive" className="rounded-full shadow-lg px-8 py-5 text-lg md:px-10 md:py-6 md:text-xl font-semibold">
              {phaseData.buttonText}
            </Button>
          </div>
        );

      case 'social_proof':
        const images = PlaceHolderImages.filter(img => img.id.startsWith('antes'));
        return (
           <div className="w-full bg-white text-foreground py-12 md:py-20">
             <div className="container mx-auto px-4 flex flex-col items-center text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-black">Resultados Reales de Mujeres Reales</h2>
                <p className="text-lg md:text-xl text-muted-foreground mb-10 md:mb-12 max-w-3xl">Cientos de mujeres ya han transformado sus piernas y sus vidas con el Método Piernas Ligeras.</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mb-10 md:mb-12 w-full max-w-5xl">
                    {images.map((img, index) => (
                        <Card key={img.id} className="bg-card border-border shadow-xl overflow-hidden transform hover:scale-105 transition-transform duration-300">
                           <Image src={img.imageUrl} alt={img.description} width={300} height={400} data-ai-hint={img.imageHint} className="object-cover w-full h-64" />
                            <CardContent className="p-4">
                                <p className="mt-2 text-center italic text-muted-foreground text-sm md:text-base">"{phaseData.testimonials?.[index]}"</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
                <Button onClick={onNext} size="lg" variant="destructive" className="rounded-full shadow-lg px-10 py-6 text-lg md:px-12 md:py-7 md:text-xl font-bold animate-pulse">
                    {phaseData.buttonText}
                </Button>
             </div>
           </div>
        );
      
      case 'final':
        return (
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto p-4">
             <div className="w-full bg-destructive text-destructive-foreground p-4 rounded-lg mb-8 text-center shadow-lg">
                <h3 className="text-lg md:text-xl font-bold uppercase">¡Oferta por tiempo limitado!</h3>
                <p className="text-base md:text-lg">Aprovecha un <strong>75% de descuento</strong> solo por esta semana</p>
                <p className="text-2xl md:text-3xl font-bold mt-2">
                    <span className="line-through opacity-70 mr-3">USD 40</span>
                    <span>USD 9.90</span>
                </p>
                 <p className="text-xs mt-1">(o lo equivalente en tu moneda local)</p>
            </div>
             {phaseData.imageUrl && (
              <Image src={phaseData.imageUrl} alt={phaseData.imageAlt || ""} width={500} height={400} className="rounded-lg shadow-2xl object-contain w-full max-w-md h-auto mb-8" />
            )}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-8 w-full">
              {phaseData.cards?.map((card, index) => (
                <Card key={index} className="bg-primary text-white p-4 flex flex-col shadow-2xl rounded-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg text-white">
                      {card.icon && <card.icon className="w-6 h-6" />}
                      {card.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <ul className="space-y-3 text-left text-sm text-white/90">
                      {card.items.map((item, i) => (
                        <li key={i} className="flex items-start gap-3">
                          {item.icon ? <item.icon className="w-5 h-5 mt-0.5 text-green-300" /> : <Check className="w-5 h-5 mt-0.5 text-green-300"/>}
                          <span dangerouslySetInnerHTML={{__html: item.text}}></span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
            <Button asChild size="lg" className="rounded-full shadow-lg px-6 py-6 text-xl md:text-2xl font-bold w-full max-w-md animate-pulse">
                <a href={phaseData.paymentUrl} target="_blank" rel="noopener noreferrer">
                    {phaseData.buttonText} <ArrowRight className="ml-2" />
                </a>
            </Button>
            <p className="mt-6 text-muted-foreground text-sm">{phaseData.subText}</p>
          </div>
        );

      default:
        return <div>Fase desconocida</div>;
    }
  };

  return <div className="w-full">{renderContent()}</div>;
}

    

    

    