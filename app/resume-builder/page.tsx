"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Plus, Trash2, Download, Eye, Save, User, Briefcase, GraduationCap, Code } from "lucide-react"
import { DashboardHeader } from "@/components/dashboard-header"

export default function ResumeBuilderPage() {
  const [resumeData, setResumeData] = useState({
    personalInfo: {
      fullName: "John Doe",
      email: "john.doe@email.com",
      phone: "(555) 123-4567",
      location: "New York, NY",
      linkedin: "linkedin.com/in/johndoe",
      website: "johndoe.dev",
    },
    summary:
      "Experienced software engineer with 5+ years of expertise in full-stack development, specializing in React, Node.js, and cloud technologies. Passionate about creating scalable solutions and leading development teams.",
    experience: [
      {
        id: 1,
        title: "Senior Software Engineer",
        company: "Tech Corp",
        location: "New York, NY",
        startDate: "2022-01",
        endDate: "Present",
        description:
          "Led development of microservices architecture serving 1M+ users. Mentored junior developers and improved deployment efficiency by 40%.",
      },
      {
        id: 2,
        title: "Software Engineer",
        company: "StartupXYZ",
        location: "San Francisco, CA",
        startDate: "2020-06",
        endDate: "2021-12",
        description:
          "Built responsive web applications using React and Node.js. Collaborated with design team to implement pixel-perfect UI components.",
      },
    ],
    education: [
      {
        id: 1,
        degree: "Bachelor of Science in Computer Science",
        school: "University of Technology",
        location: "Boston, MA",
        graduationDate: "2020-05",
        gpa: "3.8",
      },
    ],
    skills: ["JavaScript", "React", "Node.js", "Python", "AWS", "Docker", "MongoDB", "PostgreSQL"],
  })

  const addExperience = () => {
    const newExp = {
      id: Date.now(),
      title: "",
      company: "",
      location: "",
      startDate: "",
      endDate: "",
      description: "",
    }
    setResumeData({
      ...resumeData,
      experience: [...resumeData.experience, newExp],
    })
  }

  const removeExperience = (id: number) => {
    setResumeData({
      ...resumeData,
      experience: resumeData.experience.filter((exp) => exp.id !== id),
    })
  }

  const updateExperience = (id: number, field: string, value: string) => {
    setResumeData({
      ...resumeData,
      experience: resumeData.experience.map((exp) => (exp.id === id ? { ...exp, [field]: value } : exp)),
    })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Resume Builder</h1>
          <p className="text-gray-600">Create a professional resume that gets you noticed</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Editor Panel */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900">Edit Resume</h2>
              <div className="flex space-x-2">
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

            <Tabs defaultValue="personal" className="w-full">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="personal" className="text-xs">
                  <User className="w-4 h-4 mr-1" />
                  Personal
                </TabsTrigger>
                <TabsTrigger value="summary" className="text-xs">
                  Summary
                </TabsTrigger>
                <TabsTrigger value="experience" className="text-xs">
                  <Briefcase className="w-4 h-4 mr-1" />
                  Experience
                </TabsTrigger>
                <TabsTrigger value="education" className="text-xs">
                  <GraduationCap className="w-4 h-4 mr-1" />
                  Education
                </TabsTrigger>
                <TabsTrigger value="skills" className="text-xs">
                  <Code className="w-4 h-4 mr-1" />
                  Skills
                </TabsTrigger>
              </TabsList>

              <TabsContent value="personal" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Personal Information</CardTitle>
                    <CardDescription>Your contact details and basic information</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="fullName">Full Name</Label>
                        <Input
                          id="fullName"
                          value={resumeData.personalInfo.fullName}
                          onChange={(e) =>
                            setResumeData({
                              ...resumeData,
                              personalInfo: { ...resumeData.personalInfo, fullName: e.target.value },
                            })
                          }
                        />
                      </div>
                      <div>
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          value={resumeData.personalInfo.email}
                          onChange={(e) =>
                            setResumeData({
                              ...resumeData,
                              personalInfo: { ...resumeData.personalInfo, email: e.target.value },
                            })
                          }
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="phone">Phone</Label>
                        <Input
                          id="phone"
                          value={resumeData.personalInfo.phone}
                          onChange={(e) =>
                            setResumeData({
                              ...resumeData,
                              personalInfo: { ...resumeData.personalInfo, phone: e.target.value },
                            })
                          }
                        />
                      </div>
                      <div>
                        <Label htmlFor="location">Location</Label>
                        <Input
                          id="location"
                          value={resumeData.personalInfo.location}
                          onChange={(e) =>
                            setResumeData({
                              ...resumeData,
                              personalInfo: { ...resumeData.personalInfo, location: e.target.value },
                            })
                          }
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="linkedin">LinkedIn</Label>
                        <Input
                          id="linkedin"
                          value={resumeData.personalInfo.linkedin}
                          onChange={(e) =>
                            setResumeData({
                              ...resumeData,
                              personalInfo: { ...resumeData.personalInfo, linkedin: e.target.value },
                            })
                          }
                        />
                      </div>
                      <div>
                        <Label htmlFor="website">Website</Label>
                        <Input
                          id="website"
                          value={resumeData.personalInfo.website}
                          onChange={(e) =>
                            setResumeData({
                              ...resumeData,
                              personalInfo: { ...resumeData.personalInfo, website: e.target.value },
                            })
                          }
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="summary" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Professional Summary</CardTitle>
                    <CardDescription>A brief overview of your experience and skills</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Textarea
                      placeholder="Write a compelling summary of your professional background..."
                      value={resumeData.summary}
                      onChange={(e) => setResumeData({ ...resumeData, summary: e.target.value })}
                      rows={6}
                    />
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="experience" className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium">Work Experience</h3>
                  <Button onClick={addExperience} size="sm">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Experience
                  </Button>
                </div>

                {resumeData.experience.map((exp, index) => (
                  <Card key={exp.id}>
                    <CardHeader className="flex flex-row items-center justify-between">
                      <CardTitle className="text-base">Experience {index + 1}</CardTitle>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeExperience(exp.id)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label>Job Title</Label>
                          <Input
                            value={exp.title}
                            onChange={(e) => updateExperience(exp.id, "title", e.target.value)}
                            placeholder="e.g. Software Engineer"
                          />
                        </div>
                        <div>
                          <Label>Company</Label>
                          <Input
                            value={exp.company}
                            onChange={(e) => updateExperience(exp.id, "company", e.target.value)}
                            placeholder="e.g. Google"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <Label>Location</Label>
                          <Input
                            value={exp.location}
                            onChange={(e) => updateExperience(exp.id, "location", e.target.value)}
                            placeholder="e.g. New York, NY"
                          />
                        </div>
                        <div>
                          <Label>Start Date</Label>
                          <Input
                            type="month"
                            value={exp.startDate}
                            onChange={(e) => updateExperience(exp.id, "startDate", e.target.value)}
                          />
                        </div>
                        <div>
                          <Label>End Date</Label>
                          <Input
                            value={exp.endDate}
                            onChange={(e) => updateExperience(exp.id, "endDate", e.target.value)}
                            placeholder="Present"
                          />
                        </div>
                      </div>
                      <div>
                        <Label>Description</Label>
                        <Textarea
                          value={exp.description}
                          onChange={(e) => updateExperience(exp.id, "description", e.target.value)}
                          placeholder="Describe your responsibilities and achievements..."
                          rows={3}
                        />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="education" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Education</CardTitle>
                    <CardDescription>Your educational background</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label>Degree</Label>
                      <Input
                        value={resumeData.education[0]?.degree || ""}
                        placeholder="e.g. Bachelor of Science in Computer Science"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>School</Label>
                        <Input
                          value={resumeData.education[0]?.school || ""}
                          placeholder="e.g. University of Technology"
                        />
                      </div>
                      <div>
                        <Label>Location</Label>
                        <Input value={resumeData.education[0]?.location || ""} placeholder="e.g. Boston, MA" />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>Graduation Date</Label>
                        <Input type="month" value={resumeData.education[0]?.graduationDate || ""} />
                      </div>
                      <div>
                        <Label>GPA (Optional)</Label>
                        <Input value={resumeData.education[0]?.gpa || ""} placeholder="e.g. 3.8" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="skills" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Skills</CardTitle>
                    <CardDescription>Add your technical and professional skills</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {resumeData.skills.map((skill, index) => (
                        <Badge key={index} variant="secondary" className="px-3 py-1">
                          {skill}
                          <button
                            onClick={() => {
                              const newSkills = resumeData.skills.filter((_, i) => i !== index)
                              setResumeData({ ...resumeData, skills: newSkills })
                            }}
                            className="ml-2 text-gray-500 hover:text-red-500"
                          >
                            ×
                          </button>
                        </Badge>
                      ))}
                    </div>
                    <div className="flex space-x-2">
                      <Input
                        placeholder="Add a skill (e.g. JavaScript)"
                        onKeyPress={(e) => {
                          if (e.key === "Enter") {
                            const input = e.target as HTMLInputElement
                            if (input.value.trim()) {
                              setResumeData({
                                ...resumeData,
                                skills: [...resumeData.skills, input.value.trim()],
                              })
                              input.value = ""
                            }
                          }
                        }}
                      />
                      <Button
                        onClick={(e) => {
                          const input = (e.target as HTMLElement).previousElementSibling as HTMLInputElement
                          if (input.value.trim()) {
                            setResumeData({
                              ...resumeData,
                              skills: [...resumeData.skills, input.value.trim()],
                            })
                            input.value = ""
                          }
                        }}
                      >
                        Add
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Preview Panel */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900">Preview</h2>
              <Button variant="outline" size="sm">
                <Eye className="w-4 h-4 mr-2" />
                Full Screen
              </Button>
            </div>

            <Card className="bg-white shadow-lg">
              <CardContent className="p-8">
                {/* Resume Preview */}
                <div className="space-y-6">
                  {/* Header */}
                  <div className="text-center border-b pb-6">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">{resumeData.personalInfo.fullName}</h1>
                    <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-600">
                      <span>{resumeData.personalInfo.email}</span>
                      <span>•</span>
                      <span>{resumeData.personalInfo.phone}</span>
                      <span>•</span>
                      <span>{resumeData.personalInfo.location}</span>
                    </div>
                    <div className="flex flex-wrap justify-center gap-4 text-sm text-blue-600 mt-2">
                      <span>{resumeData.personalInfo.linkedin}</span>
                      <span>•</span>
                      <span>{resumeData.personalInfo.website}</span>
                    </div>
                  </div>

                  {/* Summary */}
                  {resumeData.summary && (
                    <div>
                      <h2 className="text-lg font-semibold text-gray-900 mb-3 border-b border-gray-200 pb-1">
                        PROFESSIONAL SUMMARY
                      </h2>
                      <p className="text-gray-700 leading-relaxed">{resumeData.summary}</p>
                    </div>
                  )}

                  {/* Experience */}
                  {resumeData.experience.length > 0 && (
                    <div>
                      <h2 className="text-lg font-semibold text-gray-900 mb-3 border-b border-gray-200 pb-1">
                        PROFESSIONAL EXPERIENCE
                      </h2>
                      <div className="space-y-4">
                        {resumeData.experience.map((exp) => (
                          <div key={exp.id}>
                            <div className="flex justify-between items-start mb-1">
                              <div>
                                <h3 className="font-semibold text-gray-900">{exp.title}</h3>
                                <p className="text-gray-700">
                                  {exp.company} • {exp.location}
                                </p>
                              </div>
                              <span className="text-sm text-gray-600">
                                {exp.startDate} - {exp.endDate}
                              </span>
                            </div>
                            <p className="text-gray-700 text-sm leading-relaxed">{exp.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Education */}
                  {resumeData.education.length > 0 && resumeData.education[0].degree && (
                    <div>
                      <h2 className="text-lg font-semibold text-gray-900 mb-3 border-b border-gray-200 pb-1">
                        EDUCATION
                      </h2>
                      <div>
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="font-semibold text-gray-900">{resumeData.education[0].degree}</h3>
                            <p className="text-gray-700">
                              {resumeData.education[0].school} • {resumeData.education[0].location}
                            </p>
                          </div>
                          <span className="text-sm text-gray-600">{resumeData.education[0].graduationDate}</span>
                        </div>
                        {resumeData.education[0].gpa && (
                          <p className="text-sm text-gray-600 mt-1">GPA: {resumeData.education[0].gpa}</p>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Skills */}
                  {resumeData.skills.length > 0 && (
                    <div>
                      <h2 className="text-lg font-semibold text-gray-900 mb-3 border-b border-gray-200 pb-1">
                        TECHNICAL SKILLS
                      </h2>
                      <div className="flex flex-wrap gap-2">
                        {resumeData.skills.map((skill, index) => (
                          <span key={index} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
