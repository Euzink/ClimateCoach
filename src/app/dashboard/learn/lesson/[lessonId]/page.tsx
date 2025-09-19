"use client";

import { useState, useRef, useEffect, type FormEvent } from "react";
import { useParams, useRouter } from 'next/navigation';
import { answerClimateQuestion } from "@/ai/flows/answer-climate-questions";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Send, Bot, User, ArrowLeft, ArrowRight, CheckCircle, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { allLessons, type Lesson } from "@/lib/lessons-data";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

export default function LessonPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content:
        "I'm here to help! Ask any questions you have about this lesson.",
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [currentQuizQuestion, setCurrentQuizQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswerChecked, setIsAnswerChecked] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);

  const { toast } = useToast();
  const router = useRouter();
  const params = useParams();
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const { lessonId } = params;
    const foundLesson = allLessons.find(l => l.id === lessonId);
    if (foundLesson) {
      setLesson(foundLesson);
    } else {
      router.push('/dashboard/learn');
    }
  }, [params, router]);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages]);
  
  const handleSendMessage = async (e: FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: inputValue,
    };
    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);

    try {
      const result = await answerClimateQuestion({ question: inputValue });
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: result.answer,
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error("AI Error:", error);
      toast({
        variant: "destructive",
        title: "Oh no! Something went wrong.",
        description: "There was a problem communicating with the AI. Please try again.",
      });
      setMessages((prev) => prev.slice(0, -1));
    } finally {
      setIsLoading(false);
    }
  };

  const handleCheckAnswer = () => {
      if (!selectedAnswer) return;
      setIsAnswerChecked(true);
  };
  
  const handleNextQuestion = () => {
      setIsAnswerChecked(false);
      setSelectedAnswer(null);
      if(lesson && currentQuizQuestion < lesson.quiz.length - 1) {
          setCurrentQuizQuestion(prev => prev + 1);
      } else {
          // Quiz finished, navigate to next lesson or back to learn page
          const currentIndex = allLessons.findIndex(l => l.id === lesson?.id);
          if (currentIndex !== -1 && currentIndex < allLessons.length - 1) {
              const nextLesson = allLessons[currentIndex + 1];
              router.push(`/dashboard/learn/lesson/${nextLesson.id}`);
          } else {
              router.push('/dashboard/learn');
          }
      }
  };

  if (!lesson) {
    return <div>Loading lesson...</div>;
  }
  
  const currentQuestion = lesson.quiz[currentQuizQuestion];
  const isCorrect = selectedAnswer === currentQuestion.correctAnswer;

  return (
    <div className="grid lg:grid-cols-3 gap-8 h-[calc(100vh-8rem)]">
      <div className="lg:col-span-2 h-full flex flex-col">
        <Card className="flex-grow flex flex-col">
          <CardHeader>
             <Button variant="ghost" size="sm" onClick={() => router.push('/dashboard/learn')} className="self-start mb-2">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back to Learning Path
            </Button>
            <CardTitle className="font-headline text-3xl">{lesson.title}</CardTitle>
            <CardDescription>{lesson.module}</CardDescription>
          </CardHeader>
          <CardContent className="flex-grow overflow-auto pr-4">
            {!showQuiz ? (
              <ScrollArea className="h-full pr-4">
                  <div className="space-y-4 prose dark:prose-invert max-w-none">
                      {lesson.content.map((paragraph, index) => (
                          <p key={index} className="text-base leading-relaxed">{paragraph}</p>
                      ))}
                  </div>
              </ScrollArea>
            ) : (
                <div className="space-y-6 animate-fade-in-up">
                    <h3 className="text-xl font-semibold">{`Quiz: Question ${currentQuizQuestion + 1} of ${lesson.quiz.length}`}</h3>
                    <p className="text-lg">{currentQuestion.question}</p>
                    <RadioGroup value={selectedAnswer ?? ''} onValueChange={setSelectedAnswer} disabled={isAnswerChecked}>
                        {currentQuestion.options.map(option => (
                           <Label key={option} htmlFor={option} className={cn(
                                "flex items-center p-4 rounded-lg border-2 cursor-pointer transition-colors",
                                selectedAnswer === option && "border-primary bg-primary/10",
                                isAnswerChecked && option === currentQuestion.correctAnswer && "border-green-500 bg-green-500/10",
                                isAnswerChecked && selectedAnswer === option && !isCorrect && "border-destructive bg-destructive/10"
                            )}>
                               <RadioGroupItem value={option} id={option} className="mr-3" />
                                {option}
                                {isAnswerChecked && option === currentQuestion.correctAnswer && <CheckCircle className="ml-auto h-5 w-5 text-green-500" />}
                                {isAnswerChecked && selectedAnswer === option && !isCorrect && <XCircle className="ml-auto h-5 w-5 text-destructive" />}
                           </Label>
                        ))}
                    </RadioGroup>
                    {isAnswerChecked && (
                        <div className={`p-4 rounded-md animate-fade-in ${isCorrect ? 'bg-green-100 dark:bg-green-900/30' : 'bg-red-100 dark:bg-red-900/30'}`}>
                            <p className="font-bold">{isCorrect ? 'Correct!' : 'Not quite.'}</p>
                            <p>{currentQuestion.explanation}</p>
                        </div>
                    )}
                </div>
            )}
          </CardContent>
           <CardFooter>
             { !showQuiz ?
                <Button onClick={() => setShowQuiz(true)} className="ml-auto">
                    Start Quiz <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                :
                 isAnswerChecked ?
                    <Button onClick={handleNextQuestion} className="ml-auto">
                        {currentQuizQuestion < lesson.quiz.length - 1 ? "Next Question" : "Finish Quiz"} <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                    :
                    <Button onClick={handleCheckAnswer} disabled={!selectedAnswer} className="ml-auto">
                        Check Answer
                    </Button>
            }
          </CardFooter>
        </Card>
      </div>
      <Card className="h-full flex flex-col">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <Bot /> AI Tutor
            </CardTitle>
          </CardHeader>
          <CardContent className="flex-grow overflow-auto">
            <ScrollArea className="h-full pr-4" ref={scrollAreaRef}>
              <div className="space-y-6">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={cn(
                      "flex items-start gap-3",
                      message.role === "user" ? "justify-end" : ""
                    )}
                  >
                    {message.role === "assistant" && (
                      <Avatar className="w-8 h-8">
                        <AvatarFallback className="bg-primary text-primary-foreground">
                          <Bot size={20} />
                        </AvatarFallback>
                      </Avatar>
                    )}
                    <div
                      className={cn(
                        "max-w-xs rounded-lg p-3 text-sm animate-fade-in-up",
                        message.role === "user"
                          ? "bg-primary text-primary-foreground"
                          : "bg-card border"
                      )}
                    >
                      <p>{message.content}</p>
                    </div>
                    {message.role === "user" && (
                      <Avatar className="w-8 h-8">
                        <AvatarFallback>
                          <User size={20} />
                        </AvatarFallback>
                      </Avatar>
                    )}
                  </div>
                ))}
                {isLoading && (
                   <div className="flex items-start gap-3">
                      <Avatar className="w-8 h-8">
                          <AvatarFallback className="bg-primary text-primary-foreground">
                          <Bot size={20} />
                          </AvatarFallback>
                      </Avatar>
                      <div className="max-w-xs rounded-lg p-3 bg-card border">
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <span className="h-2 w-2 bg-muted-foreground rounded-full animate-pulse delay-0"></span>
                              <span className="h-2 w-2 bg-muted-foreground rounded-full animate-pulse delay-150"></span>
                              <span className="h-2 w-2 bg-muted-foreground rounded-full animate-pulse delay-300"></span>
                          </div>
                      </div>
                  </div>
                )}
              </div>
            </ScrollArea>
          </CardContent>
          <CardFooter>
            <form onSubmit={handleSendMessage} className="flex w-full items-center space-x-2">
              <Input
                id="message"
                placeholder="Ask a question..."
                className="flex-1"
                autoComplete="off"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                disabled={isLoading}
              />
              <Button type="submit" size="icon" disabled={isLoading}>
                <Send className="h-4 w-4" />
                <span className="sr-only">Send</span>
              </Button>
            </form>
          </CardFooter>
        </Card>
    </div>
  );
}
