import { useState, useEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Heart, ArrowLeft, ArrowRight, Sparkles, Crown, Check, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useLanguage } from "@/hooks/useLanguage";
import LanguageToggle from "@/components/LanguageToggle";
import { getQuestionBank, QuestionBankQuestion } from "@/content/questionBanks";
import { getModule, DimensionConfig } from "@/lib/moduleRegistry";

const moduleKey = "relationship_identity";
const questionBank = getQuestionBank(moduleKey);
const moduleConfig = getModule(moduleKey);

const questions: QuestionBankQuestion[] = questionBank?.questions || [];
const dimensions: DimensionConfig[] = moduleConfig?.dimensions || [];

// Calculate dimension scores from answers
const calculateResults = (answers: Record<string, number>) => {
  const dimensionScores: Record<string, { total: number; count: number }> = {};
  
  Object.entries(answers).forEach(([questionId, value]) => {
    const question = questions.find(q => q.questionId === questionId);
    if (question) {
      const dimKey = question.dimensionKey;
      if (!dimensionScores[dimKey]) {
        dimensionScores[dimKey] = { total: 0, count: 0 };
      }
      // Handle reverse scoring
      const score = question.reverse ? (6 - value) : value;
      dimensionScores[dimKey].total += score;
      dimensionScores[dimKey].count += 1;
    }
  });

  return dimensions.map(dim => {
    const data = dimensionScores[dim.key];
    const score = data ? Math.round((data.total / (data.count * 5)) * 100) : 0;
    return {
      key: dim.key,
      name: dim.name,
      score,
      lowLabel: dim.lowLabel,
      highLabel: dim.highLabel,
    };
  }).filter(r => r.score > 0);
};

const Quiz = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isComplete, setIsComplete] = useState(false);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [hasPremium, setHasPremium] = useState(false);
  const { t, isRTL } = useLanguage();

  // Check payment status from URL
  useEffect(() => {
    const paymentStatus = searchParams.get("payment");
    if (paymentStatus === "success") {
      setHasPremium(true);
      setIsComplete(true);
      toast.success("Payment successful! Your premium report is ready.");
    } else if (paymentStatus === "canceled") {
      setIsComplete(true);
      toast.info("Payment canceled. You can still view your free results.");
    }
  }, [searchParams]);

  const currentQuestion = questions[currentStep];
  const progress = ((currentStep + 1) / questions.length) * 100;
  const results = isComplete ? calculateResults(answers) : [];

  const handleAnswer = (value: number) => {
    if (currentQuestion) {
      setAnswers({ ...answers, [currentQuestion.questionId]: value });
    }
  };

  const handleNext = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsComplete(true);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handlePurchasePremium = async () => {
    setIsProcessingPayment(true);
    try {
      const { data, error } = await supabase.functions.invoke("create-payment", {
        body: {},
      });

      if (error) throw error;
      if (data?.url) {
        window.location.href = data.url;
      }
    } catch (error) {
      console.error("Payment error:", error);
      toast.error("Failed to start checkout. Please try again.");
      setIsProcessingPayment(false);
    }
  };

  const sliderLabels = [
    currentQuestion?.leftLabel || t.quiz.stronglyDisagree,
    "",
    t.quiz.neutral,
    "",
    currentQuestion?.rightLabel || t.quiz.stronglyAgree,
  ];

  const sliderSizes = [
    { size: "w-14 h-14" },
    { size: "w-12 h-12" },
    { size: "w-10 h-10" },
    { size: "w-12 h-12" },
    { size: "w-14 h-14" },
  ];

  if (isComplete) {
    return (
      <div className={`min-h-screen gradient-hero flex items-center justify-center p-4 ${isRTL ? "rtl" : "ltr"}`} dir={isRTL ? "rtl" : "ltr"}>
        <div className="w-full max-w-2xl">
          <div className="glass-card p-8 animate-fade-up">
            <div className="text-center mb-8">
              <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-sage to-emerald-500 flex items-center justify-center shadow-glow animate-float">
                <Sparkles className="w-10 h-10 text-white" />
              </div>

              <h1 className="text-3xl font-display font-bold text-foreground mb-2">
                {t.quiz.yourStyleRevealed}
              </h1>
              <p className="text-muted-foreground">
                {t.quiz.hereIsAGlimpse}
              </p>
            </div>

            {/* Free Results - Dimension Bars */}
            <div className="space-y-4 mb-8 max-h-80 overflow-y-auto pr-2">
              {results.map((result) => (
                <div key={result.key} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium text-foreground">{result.name}</span>
                    <span className="text-muted-foreground">{result.score}%</span>
                  </div>
                  <div className="h-3 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-sage to-emerald-500 rounded-full transition-all duration-500"
                      style={{ width: `${result.score}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>{result.lowLabel}</span>
                    <span>{result.highLabel}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Premium Upsell or Premium Content */}
            {hasPremium ? (
              <div className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20 rounded-2xl p-6 border border-amber-200/50 dark:border-amber-800/50 mb-6">
                <div className="flex items-center gap-2 mb-4">
                  <Crown className="w-5 h-5 text-amber-500" />
                  <h3 className="font-display font-bold text-foreground">{t.quiz.yourPremiumReport}</h3>
                </div>
                <div className="space-y-3 text-sm text-muted-foreground">
                  <p><strong className="text-foreground">{t.quiz.deepInsight}</strong> {t.quiz.deepInsightText}</p>
                  <p><strong className="text-foreground">{t.quiz.relationshipStrength}</strong> {t.quiz.relationshipStrengthText}</p>
                  <p><strong className="text-foreground">{t.quiz.growthArea}</strong> {t.quiz.growthAreaText}</p>
                  <p><strong className="text-foreground">{t.quiz.communicationScript}</strong> {t.quiz.communicationScriptText}</p>
                </div>
              </div>
            ) : (
              <div className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20 rounded-2xl p-6 border border-amber-200/50 dark:border-amber-800/50 mb-6">
                <div className="flex items-center gap-2 mb-4">
                  <Crown className="w-5 h-5 text-amber-500" />
                  <h3 className="font-display font-bold text-foreground">{t.quiz.unlockFullReport}</h3>
                  <span className={`${isRTL ? "mr-auto" : "ml-auto"} text-lg font-bold text-amber-600`}>$9</span>
                </div>
                <ul className="space-y-2 mb-6 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-sage flex-shrink-0" />
                    {t.quiz.deepAnalysis}
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-sage flex-shrink-0" />
                    {t.quiz.personalizedScripts}
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-sage flex-shrink-0" />
                    {t.quiz.strengthsBlindSpots}
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-sage flex-shrink-0" />
                    {t.quiz.actionableHabits}
                  </li>
                </ul>
                <Button 
                  variant="hero" 
                  size="lg" 
                  className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600"
                  onClick={handlePurchasePremium}
                  disabled={isProcessingPayment}
                >
                  {isProcessingPayment ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      {t.quiz.processing}
                    </>
                  ) : (
                    <>
                      <Crown className="w-5 h-5" />
                      {t.quiz.getFullReport}
                    </>
                  )}
                </Button>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3">
              <Link to="/auth" className="flex-1">
                <Button variant="hero" size="lg" className="w-full">
                  {t.quiz.saveMyResults}
                  <ArrowRight className={`w-5 h-5 ${isRTL ? "rotate-180" : ""}`} />
                </Button>
              </Link>
              <Link to="/" className="flex-1">
                <Button variant="outline" size="lg" className="w-full">
                  {t.quiz.returnHome}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!currentQuestion) {
    return (
      <div className="min-h-screen gradient-hero flex items-center justify-center">
        <p className="text-muted-foreground">Loading questions...</p>
      </div>
    );
  }

  const dimensionConfig = dimensions.find(d => d.key === currentQuestion.dimensionKey);

  return (
    <div className={`min-h-screen gradient-hero flex flex-col ${isRTL ? "rtl" : "ltr"}`} dir={isRTL ? "rtl" : "ltr"}>
      {/* Header */}
      <header className="p-4">
        <div className="container mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sage to-emerald-500 flex items-center justify-center">
              <Heart className="w-4 h-4 text-white" />
            </div>
            <span className="font-display text-lg font-bold text-foreground">Bonded</span>
          </Link>
          <div className="flex items-center gap-2">
            <LanguageToggle />
            <Link to="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              {t.quiz.exitQuiz}
            </Link>
          </div>
        </div>
      </header>

      {/* Progress */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center gap-4">
          <span className="text-sm font-medium text-muted-foreground">
            {currentStep + 1} {t.quiz.of} {questions.length}
          </span>
          <Progress value={progress} className="flex-1 h-2" />
        </div>
      </div>

      {/* Question */}
      <main className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-2xl text-center animate-fade-up" key={currentStep}>
          <p className="text-sm font-medium text-sage mb-4 uppercase tracking-wide">
            {dimensionConfig?.name || currentQuestion.dimensionKey}
          </p>

          <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-12">
            {currentQuestion.statementMe}
          </h2>

          {/* Slider circles */}
          <div className={`flex items-center justify-center gap-4 md:gap-6 mb-8 ${isRTL ? "flex-row-reverse" : ""}`}>
            {sliderSizes.map((item, index) => {
              const value = isRTL ? 5 - index : index + 1;
              const isSelected = answers[currentQuestion.questionId] === value;

              return (
                <button
                  key={index}
                  onClick={() => handleAnswer(value)}
                  className={`${item.size} rounded-full border-2 transition-all duration-300 flex items-center justify-center ${
                    isSelected
                      ? "bg-gradient-to-br from-sage to-emerald-500 border-sage text-white shadow-glow scale-110"
                      : "bg-white/80 border-border hover:border-sage hover:scale-105"
                  }`}
                  aria-label={sliderLabels[index]}
                >
                  {isSelected && <span className="text-lg">✓</span>}
                </button>
              );
            })}
          </div>

          {/* Labels */}
          <div className={`flex justify-between text-sm text-muted-foreground ${isRTL ? "flex-row-reverse" : ""}`}>
            <span>{currentQuestion.leftLabel}</span>
            <span>{currentQuestion.rightLabel}</span>
          </div>
        </div>
      </main>

      {/* Navigation */}
      <footer className="p-4">
        <div className="container mx-auto flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={handleBack}
            disabled={currentStep === 0}
            className="gap-2"
          >
            <ArrowLeft className={`w-4 h-4 ${isRTL ? "rotate-180" : ""}`} />
            {t.quiz.back}
          </Button>

          <Button
            variant="hero"
            onClick={handleNext}
            disabled={!answers[currentQuestion.questionId]}
            className="gap-2"
          >
            {currentStep === questions.length - 1 ? t.quiz.seeResults : t.quiz.next}
            <ArrowRight className={`w-4 h-4 ${isRTL ? "rotate-180" : ""}`} />
          </Button>
        </div>
      </footer>
    </div>
  );
};

export default Quiz;
