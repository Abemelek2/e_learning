import { useState } from "react";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/components/ui/use-toast";

interface Question {
  id: string;
  text: string;
  options: {
    id: string;
    text: string;
  }[];
  correctOptionId: string;
}

interface QuizProps {
  questions: Question[];
  onComplete?: () => void;
}

export function Quiz({ questions, onComplete }: QuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);
  const { toast } = useToast();

  const handleAnswer = (questionId: string, optionId: string) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: optionId
    }));
  };

  const calculateScore = () => {
    let correct = 0;
    questions.forEach(question => {
      if (answers[question.id] === question.correctOptionId) {
        correct++;
      }
    });
    return (correct / questions.length) * 100;
  };

  const handleSubmit = () => {
    const score = calculateScore();
    setShowResults(true);
    
    if (score >= 70 && onComplete) {
      onComplete();
    }

    toast({
      title: `Quiz Complete!`,
      description: `You scored ${Math.round(score)}%. ${score >= 70 ? "You've passed!" : "Try again to improve your score."}`,
    });
  };

  const currentQ = questions[currentQuestion];

  if (showResults) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Quiz Results</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {questions.map((question, index) => {
              const isCorrect = answers[question.id] === question.correctOptionId;
              return (
                <div key={question.id} className="space-y-2">
                  <p className="font-medium">
                    Question {index + 1}: {question.text}
                  </p>
                  <p className={isCorrect ? "text-green-600" : "text-red-600"}>
                    Your answer: {
                      question.options.find(opt => opt.id === answers[question.id])?.text
                    }
                  </p>
                  {!isCorrect && (
                    <p className="text-green-600">
                      Correct answer: {
                        question.options.find(opt => opt.id === question.correctOptionId)?.text
                      }
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </CardContent>
        <CardFooter>
          <Button onClick={() => {
            setShowResults(false);
            setAnswers({});
            setCurrentQuestion(0);
          }}>
            Try Again
          </Button>
        </CardFooter>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Question {currentQuestion + 1} of {questions.length}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <p className="text-lg font-medium">{currentQ.text}</p>
          <RadioGroup
            value={answers[currentQ.id]}
            onValueChange={(value) => handleAnswer(currentQ.id, value)}
          >
            {currentQ.options.map((option) => (
              <div key={option.id} className="flex items-center space-x-2">
                <RadioGroupItem value={option.id} id={option.id} />
                <Label htmlFor={option.id}>{option.text}</Label>
              </div>
            ))}
          </RadioGroup>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button
          onClick={() => setCurrentQuestion(prev => prev - 1)}
          disabled={currentQuestion === 0}
          variant="outline"
        >
          Previous
        </Button>
        {currentQuestion === questions.length - 1 ? (
          <Button
            onClick={handleSubmit}
            disabled={!answers[currentQ.id]}
          >
            Submit Quiz
          </Button>
        ) : (
          <Button
            onClick={() => setCurrentQuestion(prev => prev + 1)}
            disabled={!answers[currentQ.id]}
          >
            Next
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}