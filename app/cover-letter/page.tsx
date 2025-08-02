"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Download, Save, Wand2, Copy, RefreshCw, FileText, Building } from "lucide-react"
import { DashboardHeader } from "@/components/dashboard-header"

export default function CoverLetterPage() {
  const [coverLetterData, setCoverLetterData] = useState({
    jobTitle: "Software Engineer",
    companyName: "Google",
    hiringManager: "Sarah Johnson",
    jobDescription:
      "We are looking for a talented Software Engineer to join our team. You will be responsible for developing scalable web applications using modern technologies like React, Node.js, and cloud platforms.",
    tone: "professional",
    content: `Dear Sarah Johnson,

I am writing to express my strong interest in the Software Engineer position at Google. With over 5 years of experience in full-stack development and a passion for creating innovative solutions, I am excited about the opportunity to contribute to your team's success.

In my current role as Senior Software Engineer at Tech Corp, I have successfully led the development of microservices architecture serving over 1 million users, which aligns perfectly with Google's scale and technical challenges. My expertise in React, Node.js, and cloud technologies, combined with my experience in mentoring junior developers, makes me well-suited for this position.

What particularly excites me about this opportunity is Google's commitment to innovation and its impact on billions of users worldwide. I am eager to bring my technical skills and collaborative approach to help drive your team's objectives forward.

I would welcome the opportunity to discuss how my background and enthusiasm can contribute to Google's continued success. Thank you for considering my application.

Sincerely,
John Doe`,
  })

  const [isGenerating, setIsGenerating] = useState(false)

  const generateCoverLetter = async () => {
    setIsGenerating(true)
    // Simulate AI generation
    setTimeout(() => {
      const newContent = `Dear ${coverLetterData.hiringManager || "Hiring Manager"},

I am excited to apply for the ${coverLetterData.jobTitle} position at ${coverLetterData.companyName}. Your job posting immediately caught my attention because it perfectly aligns with my technical expertise and career aspirations.

With my extensive background in software development, I have developed strong skills in the technologies mentioned in your job description. My experience includes building scalable web applications, working with modern frameworks, and collaborating with cross-functional teams to deliver high-quality solutions.

At my previous role, I successfully implemented solutions that improved system performance by 40% and reduced deployment time significantly. I believe these achievements demonstrate my ability to make meaningful contributions to ${coverLetterData.companyName}'s engineering team.

I am particularly drawn to ${coverLetterData.companyName} because of your reputation for innovation and commitment to excellence. I would love the opportunity to discuss how my skills and passion for technology can contribute to your team's success.

Thank you for your time and consideration. I look forward to hearing from you.

Best regards,
John Doe`

      setCoverLetterData({ ...coverLetterData, content: newContent })
      setIsGenerating(false)
    }, 2000)
  }

  const templates = [
    { id: "professional", name: "Professional", description: "Formal and traditional tone" },
    { id: "modern", name: "Modern", description: "Contemporary and engaging" },
    { id: "creative", name: "Creative", description: "Unique and expressive" },
    { id: "technical", name: "Technical", description: "Focus on technical skills" },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Cover Letter Generator</h1>
          <p className="text-gray-600">Create compelling cover letters tailored to specific job applications</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Input Panel */}
          <div className="lg:col-span-1 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Building className="w-5 h-5 mr-2" />
                  Job Details
                </CardTitle>
                <CardDescription>Enter the job and company information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="jobTitle">Job Title</Label>
                  <Input
                    id="jobTitle"
                    value={coverLetterData.jobTitle}
                    onChange={(e) => setCoverLetterData({ ...coverLetterData, jobTitle: e.target.value })}
                    placeholder="e.g. Software Engineer"
                  />
                </div>
                <div>
                  <Label htmlFor="companyName">Company Name</Label>
                  <Input
                    id="companyName"
                    value={coverLetterData.companyName}
                    onChange={(e) => setCoverLetterData({ ...coverLetterData, companyName: e.target.value })}
                    placeholder="e.g. Google"
                  />
                </div>
                <div>
                  <Label htmlFor="hiringManager">Hiring Manager (Optional)</Label>
                  <Input
                    id="hiringManager"
                    value={coverLetterData.hiringManager}
                    onChange={(e) => setCoverLetterData({ ...coverLetterData, hiringManager: e.target.value })}
                    placeholder="e.g. Sarah Johnson"
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Job Description</CardTitle>
                <CardDescription>Paste the job description to personalize your letter</CardDescription>
              </CardHeader>
              <CardContent>
                <Textarea
                  value={coverLetterData.jobDescription}
                  onChange={(e) => setCoverLetterData({ ...coverLetterData, jobDescription: e.target.value })}
                  placeholder="Paste the job description here..."
                  rows={6}
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Template & Tone</CardTitle>
                <CardDescription>Choose your writing style</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Tone</Label>
                  <Select
                    value={coverLetterData.tone}
                    onValueChange={(value) => setCoverLetterData({ ...coverLetterData, tone: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {templates.map((template) => (
                        <SelectItem key={template.id} value={template.id}>
                          <div>
                            <div className="font-medium">{template.name}</div>
                            <div className="text-sm text-gray-500">{template.description}</div>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <Button
                  onClick={generateCoverLetter}
                  disabled={isGenerating}
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                >
                  {isGenerating ? (
                    <>
                      <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Wand2 className="w-4 h-4 mr-2" />
                      Generate with AI
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Quick Tips</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                    <p>Customize each letter for the specific job and company</p>
                  </div>
                  <div className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                    <p>Highlight relevant achievements and skills</p>
                  </div>
                  <div className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                    <p>Keep it concise - aim for 3-4 paragraphs</p>
                  </div>
                  <div className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
                    <p>Use keywords from the job description</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Editor Panel */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900">Edit Cover Letter</h2>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm">
                  <Copy className="w-4 h-4 mr-2" />
                  Copy
                </Button>
                <Button variant="outline" size="sm">
                  <Save className="w-4 h-4 mr-2" />
                  Save Draft
                </Button>
                <Button size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Download PDF
                </Button>
              </div>
            </div>

            <Card className="min-h-[600px]">
              <CardContent className="p-6">
                <Textarea
                  value={coverLetterData.content}
                  onChange={(e) => setCoverLetterData({ ...coverLetterData, content: e.target.value })}
                  className="min-h-[550px] text-sm leading-relaxed resize-none border-none focus:ring-0 p-0"
                  placeholder="Your cover letter will appear here..."
                />
              </CardContent>
            </Card>

            {/* Statistics */}
            <div className="grid grid-cols-3 gap-4">
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-blue-600">{coverLetterData.content.split(" ").length}</div>
                  <div className="text-sm text-gray-600">Words</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-green-600">{coverLetterData.content.length}</div>
                  <div className="text-sm text-gray-600">Characters</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-purple-600">
                    {Math.ceil(coverLetterData.content.split(" ").length / 200)}
                  </div>
                  <div className="text-sm text-gray-600">Min Read</div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Cover Letters */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Cover Letters</CardTitle>
                <CardDescription>Your previously created cover letters</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { title: "Software Engineer - Google", date: "2 hours ago", status: "Complete" },
                    { title: "Frontend Developer - Meta", date: "1 day ago", status: "Draft" },
                    { title: "Full Stack Engineer - Netflix", date: "3 days ago", status: "Complete" },
                  ].map((letter, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                          <FileText className="w-4 h-4 text-purple-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{letter.title}</p>
                          <p className="text-sm text-gray-500">{letter.date}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant={letter.status === "Complete" ? "default" : "secondary"}>{letter.status}</Badge>
                        <Button variant="ghost" size="sm">
                          <FileText className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
