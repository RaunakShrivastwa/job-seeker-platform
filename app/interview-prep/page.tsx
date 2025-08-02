"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Play,
  Pause,
  RotateCcw,
  CheckCircle,
  Clock,
  Star,
  Users,
  Brain,
  Code,
  MessageSquare,
  TrendingUp,
  BookOpen,
} from "lucide-react"
import { DashboardHeader } from "@/components/dashboard-header"

export default function InterviewPrepPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [isRecording, setIsRecording] = useState(false)
  const [completedQuestions, setCompletedQuestions] = useState<number[]>([])

  const questionCategories = [
    {
      id: "behavioral",
      name: "Behavioral",
      icon: Users,
      color: "bg-blue-100 text-blue-600",
      count: 25,
    },
    {
      id: "technical",
      name: "Technical",
      icon: Code,
      color: "bg-green-100 text-green-600",
      count: 30,
    },
    {
      id: "situational",
      name: "Situational",
      icon: Brain,
      color: "bg-purple-100 text-purple-600",
      count: 20,
    },
    {
      id: "company",
      name: "Company Specific",
      icon: MessageSquare,
      color: "bg-orange-100 text-orange-600",
      count: 15,
    },
  ]

  const behavioralQuestions = [
    {
      id: 1,
      question: "Tell me about yourself.",
      category: "Introduction",
      difficulty: "Easy",
      tips: "Focus on your professional background, key achievements, and what you're looking for in your next role. Keep it concise and relevant to the position.",
    },
    {
      id: 2,
      question: "Describe a time when you had to work with a difficult team member.",
      category: "Teamwork",
      difficulty: "Medium",
      tips: "Use the STAR method (Situation, Task, Action, Result). Focus on how you handled the situation professionally and what you learned.",
    },
    {
      id: 3,
      question: "Tell me about a time you failed at something.",
      category: "Problem Solving",
      difficulty: "Hard",
      tips: "Choose a real failure, explain what you learned, and how you applied that learning to improve. Show growth and self-awareness.",
    },
    {
      id: 4,
      question: "Why do you want to work here?",
      category: "Motivation",
      difficulty: "Medium",
      tips: "Research the company thoroughly. Mention specific aspects of their mission, culture, or products that align with your values and career goals.",
    },
    {
      id: 5,
      question: "Where do you see yourself in 5 years?",
      category: "Career Goals",
      difficulty: "Medium",
      tips: "Show ambition while being realistic. Align your goals with potential growth opportunities at the company.",
    },
  ]

  const technicalQuestions = [
    {
      id: 1,
      question: "Explain the difference between let, const, and var in JavaScript.",
      category: "JavaScript",
      difficulty: "Easy",
      tips: "Cover scope, hoisting, and reassignment differences. Provide examples for each.",
    },
    {
      id: 2,
      question: "How would you optimize a slow-loading web page?",
      category: "Performance",
      difficulty: "Medium",
      tips: "Discuss image optimization, code splitting, caching, CDNs, and performance monitoring tools.",
    },
    {
      id: 3,
      question: "Design a system to handle 1 million concurrent users.",
      category: "System Design",
      difficulty: "Hard",
      tips: "Consider load balancing, database sharding, caching layers, and microservices architecture.",
    },
  ]

  const mockInterviews = [
    {
      id: 1,
      title: "Software Engineer - Google Style",
      duration: "45 min",
      questions: 8,
      difficulty: "Hard",
      completed: false,
    },
    {
      id: 2,
      title: "Frontend Developer - Startup",
      duration: "30 min",
      questions: 6,
      difficulty: "Medium",
      completed: true,
    },
    {
      id: 3,
      title: "Full Stack - Enterprise",
      duration: "60 min",
      questions: 10,
      difficulty: "Hard",
      completed: false,
    },
  ]

  const toggleRecording = () => {
    setIsRecording(!isRecording)
  }

  const markQuestionComplete = () => {
    if (!completedQuestions.includes(currentQuestion)) {
      setCompletedQuestions([...completedQuestions, currentQuestion])
    }
  }

  const nextQuestion = () => {
    if (currentQuestion < behavioralQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Interview Preparation</h1>
          <p className="text-gray-600">Practice with real interview questions and improve your skills</p>
        </div>

        {/* Progress Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {questionCategories.map((category) => (
            <Card key={category.id}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${category.color}`}>
                    <category.icon className="w-6 h-6" />
                  </div>
                  <Badge variant="secondary">{category.count}</Badge>
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">{category.name}</h3>
                <p className="text-sm text-gray-600">Questions available</p>
                <Progress value={Math.random() * 100} className="mt-3 h-2" />
              </CardContent>
            </Card>
          ))}
        </div>

        <Tabs defaultValue="practice" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="practice">Practice Questions</TabsTrigger>
            <TabsTrigger value="mock">Mock Interviews</TabsTrigger>
            <TabsTrigger value="tips">Interview Tips</TabsTrigger>
            <TabsTrigger value="progress">Progress</TabsTrigger>
          </TabsList>

          <TabsContent value="practice" className="space-y-6">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Question Panel */}
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>
                          Question {currentQuestion + 1} of {behavioralQuestions.length}
                        </CardTitle>
                        <CardDescription>
                          {behavioralQuestions[currentQuestion].category} •{" "}
                          {behavioralQuestions[currentQuestion].difficulty}
                        </CardDescription>
                      </div>
                      <Badge
                        variant={
                          behavioralQuestions[currentQuestion].difficulty === "Easy"
                            ? "default"
                            : behavioralQuestions[currentQuestion].difficulty === "Medium"
                              ? "secondary"
                              : "destructive"
                        }
                      >
                        {behavioralQuestions[currentQuestion].difficulty}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="p-6 bg-gray-50 rounded-lg">
                      <h3 className="text-lg font-medium text-gray-900 mb-2">
                        {behavioralQuestions[currentQuestion].question}
                      </h3>
                    </div>

                    {/* Recording Controls */}
                    <div className="flex items-center justify-center space-x-4 p-6 bg-white border-2 border-dashed border-gray-200 rounded-lg">
                      <Button
                        onClick={toggleRecording}
                        size="lg"
                        className={isRecording ? "bg-red-600 hover:bg-red-700" : "bg-green-600 hover:bg-green-700"}
                      >
                        {isRecording ? (
                          <>
                            <Pause className="w-5 h-5 mr-2" />
                            Stop Recording
                          </>
                        ) : (
                          <>
                            <Play className="w-5 h-5 mr-2" />
                            Start Recording
                          </>
                        )}
                      </Button>
                      <Button variant="outline" size="lg">
                        <RotateCcw className="w-5 h-5 mr-2" />
                        Reset
                      </Button>
                    </div>

                    {isRecording && (
                      <div className="text-center p-4 bg-red-50 rounded-lg">
                        <div className="flex items-center justify-center space-x-2 text-red-600">
                          <div className="w-3 h-3 bg-red-600 rounded-full animate-pulse"></div>
                          <span className="font-medium">Recording in progress...</span>
                        </div>
                        <p className="text-sm text-red-500 mt-1">Take your time and speak clearly</p>
                      </div>
                    )}

                    {/* Navigation */}
                    <div className="flex items-center justify-between">
                      <Button variant="outline" onClick={prevQuestion} disabled={currentQuestion === 0}>
                        Previous
                      </Button>
                      <div className="flex space-x-2">
                        <Button
                          variant="outline"
                          onClick={markQuestionComplete}
                          className="text-green-600 border-green-600 hover:bg-green-50 bg-transparent"
                        >
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Mark Complete
                        </Button>
                        <Button onClick={nextQuestion} disabled={currentQuestion === behavioralQuestions.length - 1}>
                          Next Question
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Tips Panel */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Star className="w-5 h-5 text-yellow-500 mr-2" />
                      Tips for This Question
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-700 leading-relaxed">{behavioralQuestions[currentQuestion].tips}</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Progress</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Completed</span>
                        <span className="text-sm font-medium">
                          {completedQuestions.length}/{behavioralQuestions.length}
                        </span>
                      </div>
                      <Progress
                        value={(completedQuestions.length / behavioralQuestions.length) * 100}
                        className="h-2"
                      />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button variant="outline" className="w-full justify-start bg-transparent">
                      <Code className="w-4 h-4 mr-2" />
                      Technical Questions
                    </Button>
                    <Button variant="outline" className="w-full justify-start bg-transparent">
                      <Brain className="w-4 h-4 mr-2" />
                      Situational Questions
                    </Button>
                    <Button variant="outline" className="w-full justify-start bg-transparent">
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Company Questions
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="mock" className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockInterviews.map((interview) => (
                <Card key={interview.id} className={interview.completed ? "border-green-200 bg-green-50" : ""}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{interview.title}</CardTitle>
                      {interview.completed && <CheckCircle className="w-5 h-5 text-green-600" />}
                    </div>
                    <CardDescription>
                      {interview.duration} • {interview.questions} questions
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Badge
                        variant={
                          interview.difficulty === "Easy"
                            ? "default"
                            : interview.difficulty === "Medium"
                              ? "secondary"
                              : "destructive"
                        }
                      >
                        {interview.difficulty}
                      </Badge>
                      <div className="flex items-center text-sm text-gray-500">
                        <Clock className="w-4 h-4 mr-1" />
                        {interview.duration}
                      </div>
                    </div>
                    <Button className="w-full" variant={interview.completed ? "outline" : "default"}>
                      {interview.completed ? "Review" : "Start Interview"}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="tips" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <BookOpen className="w-5 h-5 mr-2" />
                    Before the Interview
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                      <div>
                        <h4 className="font-medium">Research the Company</h4>
                        <p className="text-sm text-gray-600">
                          Learn about their mission, values, recent news, and culture
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                      <div>
                        <h4 className="font-medium">Review the Job Description</h4>
                        <p className="text-sm text-gray-600">
                          Understand the requirements and prepare relevant examples
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                      <div>
                        <h4 className="font-medium">Prepare Your Stories</h4>
                        <p className="text-sm text-gray-600">Use the STAR method for behavioral questions</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                      <div>
                        <h4 className="font-medium">Test Your Technology</h4>
                        <p className="text-sm text-gray-600">
                          Ensure your camera, microphone, and internet work properly
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Users className="w-5 h-5 mr-2" />
                    During the Interview
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="w-5 h-5 text-blue-500 mt-0.5" />
                      <div>
                        <h4 className="font-medium">Make Eye Contact</h4>
                        <p className="text-sm text-gray-600">
                          Look at the camera, not the screen, for virtual interviews
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="w-5 h-5 text-blue-500 mt-0.5" />
                      <div>
                        <h4 className="font-medium">Listen Actively</h4>
                        <p className="text-sm text-gray-600">Take notes and ask clarifying questions when needed</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="w-5 h-5 text-blue-500 mt-0.5" />
                      <div>
                        <h4 className="font-medium">Be Specific</h4>
                        <p className="text-sm text-gray-600">
                          Provide concrete examples and quantify your achievements
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="w-5 h-5 text-blue-500 mt-0.5" />
                      <div>
                        <h4 className="font-medium">Ask Questions</h4>
                        <p className="text-sm text-gray-600">
                          Show interest by asking thoughtful questions about the role
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="progress" className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Questions Practiced</p>
                      <p className="text-2xl font-bold text-gray-900">47</p>
                    </div>
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <MessageSquare className="w-6 h-6 text-blue-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Mock Interviews</p>
                      <p className="text-2xl font-bold text-gray-900">3</p>
                    </div>
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                      <Users className="w-6 h-6 text-green-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Average Score</p>
                      <p className="text-2xl font-bold text-gray-900">8.2/10</p>
                    </div>
                    <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                      <Star className="w-6 h-6 text-yellow-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Improvement</p>
                      <p className="text-2xl font-bold text-gray-900">+15%</p>
                    </div>
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                      <TrendingUp className="w-6 h-6 text-purple-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Your interview preparation history</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    {
                      activity: "Completed Mock Interview - Google Style",
                      score: "9.2/10",
                      time: "2 hours ago",
                      type: "mock",
                    },
                    {
                      activity: "Practiced Behavioral Questions",
                      score: "8 questions",
                      time: "1 day ago",
                      type: "practice",
                    },
                    {
                      activity: "Completed Technical Interview Prep",
                      score: "7.8/10",
                      time: "2 days ago",
                      type: "technical",
                    },
                  ].map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div
                          className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                            item.type === "mock"
                              ? "bg-blue-100"
                              : item.type === "practice"
                                ? "bg-green-100"
                                : "bg-purple-100"
                          }`}
                        >
                          {item.type === "mock" ? (
                            <Users
                              className={`w-5 h-5 ${
                                item.type === "mock"
                                  ? "text-blue-600"
                                  : item.type === "practice"
                                    ? "text-green-600"
                                    : "text-purple-600"
                              }`}
                            />
                          ) : item.type === "practice" ? (
                            <MessageSquare className="w-5 h-5 text-green-600" />
                          ) : (
                            <Code className="w-5 h-5 text-purple-600" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{item.activity}</p>
                          <p className="text-sm text-gray-500">{item.time}</p>
                        </div>
                      </div>
                      <Badge variant="secondary">{item.score}</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
