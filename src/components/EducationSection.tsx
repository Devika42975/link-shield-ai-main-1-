import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Mail, Link, Smartphone, Eye, ShieldX, ChevronDown, ChevronUp, CheckCircle, XCircle } from "lucide-react";

const EducationSection = () => {
  const [expandedCard, setExpandedCard] = useState<number | null>(null);
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);

  const quizQuestions = [
    {
      question: "Which of these is a red flag in an email?",
      options: [
        "Professional greeting",
        "Urgent action required immediately",
        "Company logo present",
        "Proper spelling and grammar"
      ],
      correct: 1
    },
    {
      question: "What should you do before clicking a suspicious link?",
      options: [
        "Click it to see what happens",
        "Forward it to friends",
        "Scan it with a security tool",
        "Ignore the warning signs"
      ],
      correct: 2
    },
    {
      question: "QR codes in public places should be:",
      options: [
        "Scanned immediately",
        "Treated with caution",
        "Shared on social media",
        "Always trusted"
      ],
      correct: 1
    }
  ];

  const handleQuizAnswer = (selectedAnswer: number) => {
    if (selectedAnswer === quizQuestions[currentQuestion].correct) {
      setScore(score + 1);
    }
    
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResults(true);
    }
  };

  const resetQuiz = () => {
    setQuizStarted(false);
    setCurrentQuestion(0);
    setScore(0);
    setShowResults(false);
  };
  const scamTypes = [
    {
      icon: <Mail className="h-6 w-6" />,
      title: "Phishing Emails",
      description: "Fraudulent emails designed to steal your personal information",
      warning: "High",
      tips: [
        "Check sender email carefully for typos",
        "Hover over links to see real destination",
        "Never provide passwords via email",
        "Look for urgency tactics and threats"
      ]
    },
    {
      icon: <Link className="h-6 w-6" />,
      title: "Malicious Links",
      description: "URLs that lead to dangerous websites or download malware",
      warning: "Critical",
      tips: [
        "Check URL spelling and domain",
        "Use URL scanners before clicking",
        "Avoid shortened links from unknown sources",
        "Be cautious of urgent call-to-action"
      ]
    },
    {
      icon: <Smartphone className="h-6 w-6" />,
      title: "QR Code Scams",
      description: "Malicious QR codes that redirect to phishing sites",
      warning: "Medium",
      tips: [
        "Scan QR codes with a secure app",
        "Preview URLs before visiting",
        "Be wary of QR codes in public places",
        "Don't enter personal info after scanning"
      ]
    }
  ];

  const redFlags = [
    "Urgent action required immediately",
    "Verify your account or it will be closed",
    "You've won a prize you didn't enter",
    "Click here to claim your refund",
    "Update your payment information",
    "Suspicious activity detected"
  ];

  const getWarningBadge = (level: string) => {
    const variants = {
      "High": "bg-warning text-warning-foreground",
      "Critical": "bg-danger text-danger-foreground",
      "Medium": "bg-primary text-primary-foreground"
    };
    
    return (
      <Badge className={variants[level as keyof typeof variants]}>
        {level} Risk
      </Badge>
    );
  };

  return (
    <section id="education" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">Security Education</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Learn to identify and protect yourself from common online threats and scams.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {scamTypes.map((scam, index) => (
            <Card key={index} className="relative border-2 border-card-border hover:border-primary/20 transition-all duration-300 hover:shadow-lg interactive-card">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg text-primary transition-transform hover:scale-110">
                      {scam.icon}
                    </div>
                    <div>
                      <CardTitle className="text-lg">{scam.title}</CardTitle>
                    </div>
                  </div>
                  {getWarningBadge(scam.warning)}
                </div>
                <CardDescription className="text-base">
                  {scam.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button
                    variant="ghost"
                    className="w-full justify-between p-0 h-auto font-semibold"
                    onClick={() => setExpandedCard(expandedCard === index ? null : index)}
                  >
                    <span className="flex items-center gap-2">
                      <Eye className="h-4 w-4 text-primary" />
                      What to Look For:
                    </span>
                    {expandedCard === index ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </Button>
                  {expandedCard === index && (
                    <ul className="space-y-2 animate-fade-in-up">
                      {scam.tips.map((tip, tipIndex) => (
                        <li key={tipIndex} className="text-sm flex items-start gap-2">
                          <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                          {tip}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Interactive Security Quiz */}
        <div className="mb-12">
          <Card className="max-w-2xl mx-auto border-2 border-primary/20">
            <CardHeader>
              <CardTitle className="text-center">Security Knowledge Quiz</CardTitle>
              <CardDescription className="text-center">
                Test your ability to identify security threats
              </CardDescription>
            </CardHeader>
            <CardContent>
              {!quizStarted && !showResults && (
                <div className="text-center space-y-4">
                  <p className="text-muted-foreground">Ready to test your security knowledge?</p>
                  <Button onClick={() => setQuizStarted(true)} className="scan-button">
                    Start Quiz
                  </Button>
                </div>
              )}
              
              {quizStarted && !showResults && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">
                      Question {currentQuestion + 1} of {quizQuestions.length}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      Score: {score}/{currentQuestion}
                    </span>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">
                      {quizQuestions[currentQuestion].question}
                    </h3>
                    <div className="grid gap-2">
                      {quizQuestions[currentQuestion].options.map((option, optionIndex) => (
                        <Button
                          key={optionIndex}
                          variant="outline"
                          className="justify-start text-left h-auto p-4 hover:bg-accent transition-colors"
                          onClick={() => handleQuizAnswer(optionIndex)}
                        >
                          {option}
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
              
              {showResults && (
                <div className="text-center space-y-4">
                  <div className="text-6xl mb-4">
                    {score === quizQuestions.length ? '🏆' : score >= quizQuestions.length / 2 ? '👍' : '📚'}
                  </div>
                  <h3 className="text-xl font-bold">
                    You scored {score} out of {quizQuestions.length}!
                  </h3>
                  <p className="text-muted-foreground">
                    {score === quizQuestions.length 
                      ? "Perfect! You're a security expert!" 
                      : score >= quizQuestions.length / 2 
                      ? "Good job! Keep learning about security." 
                      : "Keep studying! Security awareness is important."}
                  </p>
                  <Button onClick={resetQuiz} variant="outline">
                    Take Quiz Again
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <Card className="border-2 border-danger/20 bg-danger/5 hover:shadow-lg transition-all duration-300">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-danger">
                <AlertTriangle className="h-6 w-6 animate-pulse" />
                Red Flag Phrases
              </CardTitle>
              <CardDescription>
                Common phrases used in phishing attempts - be alert when you see these
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3">
                {redFlags.map((flag, index) => (
                  <div key={index} className="p-3 bg-background rounded-lg border border-danger/20 hover:border-danger/40 transition-all duration-300 cursor-pointer group">
                    <div className="flex items-center gap-2">
                      <ShieldX className="h-4 w-4 text-danger flex-shrink-0 group-hover:scale-110 transition-transform" />
                      <span className="text-sm font-medium">"{flag}"</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-safe/20 bg-safe/5 hover:shadow-lg transition-all duration-300">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-safe">
                <CheckCircle className="h-6 w-6" />
                Quick Security Checklist
              </CardTitle>
              <CardDescription>
                Follow these steps before clicking any suspicious link or email
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-start gap-3 group cursor-pointer hover:bg-safe/10 p-2 rounded-lg transition-colors">
                    <div className="w-6 h-6 bg-safe text-safe-foreground rounded-full flex items-center justify-center text-xs font-bold group-hover:scale-110 transition-transform">
                      1
                    </div>
                    <div>
                      <div className="font-medium">Verify the Sender</div>
                      <div className="text-sm text-muted-foreground">Check if you know and trust the source</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 group cursor-pointer hover:bg-safe/10 p-2 rounded-lg transition-colors">
                    <div className="w-6 h-6 bg-safe text-safe-foreground rounded-full flex items-center justify-center text-xs font-bold group-hover:scale-110 transition-transform">
                      2
                    </div>
                    <div>
                      <div className="font-medium">Scan with SafeScan360</div>
                      <div className="text-sm text-muted-foreground">Use our scanner to verify safety</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 group cursor-pointer hover:bg-safe/10 p-2 rounded-lg transition-colors">
                    <div className="w-6 h-6 bg-safe text-safe-foreground rounded-full flex items-center justify-center text-xs font-bold group-hover:scale-110 transition-transform">
                      3
                    </div>
                    <div>
                      <div className="font-medium">Think Before You Click</div>
                      <div className="text-sm text-muted-foreground">When in doubt, don't click or respond</div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;