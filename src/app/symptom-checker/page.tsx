'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { 
  HeartPulse, 
  User, 
  Calendar,
  AlertTriangle,
  CheckCircle,
  Clock,
  Activity,
  Lightbulb,
  Loader2
} from 'lucide-react'

interface FamilyMember {
  id: string
  full_name: string
  relationship: string
  date_of_birth: string
  gender: string
}

interface SymptomAnalysis {
  possible_conditions: string[]
  severity: 'low' | 'medium' | 'high' | 'emergency'
  recommendations: string[]
  when_to_see_doctor: string[]
  lifestyle_suggestions: string[]
}

export default function SymptomChecker() {
  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>([])
  const [selectedMember, setSelectedMember] = useState('')
  const [symptoms, setSymptoms] = useState('')
  const [duration, setDuration] = useState('')
  const [additionalInfo, setAdditionalInfo] = useState('')
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysis, setAnalysis] = useState<SymptomAnalysis | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchFamilyMembers()
  }, [])

  const fetchFamilyMembers = async () => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500))
      
      // Mock data
      setFamilyMembers([
        {
          id: '1',
          full_name: 'John Doe',
          relationship: 'self',
          date_of_birth: '1990-01-15',
          gender: 'male'
        },
        {
          id: '2',
          full_name: 'Jane Doe',
          relationship: 'spouse',
          date_of_birth: '1992-05-20',
          gender: 'female'
        },
        {
          id: '3',
          full_name: 'Child Doe',
          relationship: 'child',
          date_of_birth: '2020-03-10',
          gender: 'male'
        }
      ])
    } catch (error) {
      console.error('Failed to fetch family members:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleAnalyze = async () => {
    if (!selectedMember || !symptoms.trim()) {
      alert('Please select a family member and describe the symptoms')
      return
    }

    setIsAnalyzing(true)
    try {
      // Simulate AI analysis
      await new Promise(resolve => setTimeout(resolve, 3000))
      
      // Mock AI response
      const mockAnalysis: SymptomAnalysis = {
        possible_conditions: [
          'Common Cold',
          'Seasonal Allergies',
          'Sinus Infection'
        ],
        severity: 'low',
        recommendations: [
          'Rest and stay hydrated',
          'Use over-the-counter pain relievers',
          'Use a humidifier',
          'Monitor symptoms for 2-3 days'
        ],
        when_to_see_doctor: [
          'If symptoms persist for more than 10 days',
          'If fever exceeds 102°F (39°C)',
          'If difficulty breathing occurs',
          'If symptoms worsen suddenly'
        ],
        lifestyle_suggestions: [
          'Get adequate sleep (7-9 hours)',
          'Drink plenty of fluids',
          'Avoid alcohol and caffeine',
          'Use saline nasal spray',
          'Eat vitamin C rich foods'
        ]
      }
      
      setAnalysis(mockAnalysis)
    } catch (error) {
      console.error('Failed to analyze symptoms:', error)
    } finally {
      setIsAnalyzing(false)
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'emergency': return 'bg-red-500 text-white'
      case 'high': return 'bg-orange-500 text-white'
      case 'medium': return 'bg-yellow-500 text-white'
      case 'low': return 'bg-green-500 text-white'
      default: return 'bg-gray-500 text-white'
    }
  }

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'emergency': return <AlertTriangle className="w-5 h-5" />
      case 'high': return <AlertTriangle className="w-5 h-5" />
      case 'medium': return <Clock className="w-5 h-5" />
      case 'low': return <CheckCircle className="w-5 h-5" />
      default: return <Activity className="w-5 h-5" />
    }
  }

  const resetForm = () => {
    setSelectedMember('')
    setSymptoms('')
    setDuration('')
    setAdditionalInfo('')
    setAnalysis(null)
  }

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="h-8 bg-gray-200 rounded animate-pulse"></div>
        <div className="h-64 bg-gray-200 rounded animate-pulse"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Symptom Checker</h1>
        <p className="text-gray-600 mt-1">Get AI-powered analysis of your symptoms</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Input Form */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <HeartPulse className="w-5 h-5" />
                Describe Your Symptoms
              </CardTitle>
              <CardDescription>
                Provide detailed information about the symptoms for accurate analysis
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="family_member">Family Member *</Label>
                <Select value={selectedMember} onValueChange={setSelectedMember}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select family member" />
                  </SelectTrigger>
                  <SelectContent>
                    {familyMembers.map((member) => (
                      <SelectItem key={member.id} value={member.id}>
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white text-xs">
                            {member.full_name.charAt(0)}
                          </div>
                          {member.full_name} ({member.relationship})
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="symptoms">Symptoms *</Label>
                <Textarea
                  id="symptoms"
                  placeholder="Describe your symptoms in detail (e.g., headache, fever, cough, fatigue, etc.)"
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  rows={4}
                />
              </div>

              <div>
                <Label htmlFor="duration">Duration</Label>
                <Select value={duration} onValueChange={setDuration}>
                  <SelectTrigger>
                    <SelectValue placeholder="How long have you had these symptoms?" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="less-than-day">Less than 24 hours</SelectItem>
                    <SelectItem value="1-3-days">1-3 days</SelectItem>
                    <SelectItem value="4-7-days">4-7 days</SelectItem>
                    <SelectItem value="1-2-weeks">1-2 weeks</SelectItem>
                    <SelectItem value="2-4-weeks">2-4 weeks</SelectItem>
                    <SelectItem value="more-than-month">More than a month</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="additional_info">Additional Information</Label>
                <Textarea
                  id="additional_info"
                  placeholder="Any other relevant information (e.g., recent activities, exposure to illness, medications taken, etc.)"
                  value={additionalInfo}
                  onChange={(e) => setAdditionalInfo(e.target.value)}
                  rows={3}
                />
              </div>

              <div className="flex gap-2">
                <Button 
                  onClick={handleAnalyze} 
                  disabled={isAnalyzing || !selectedMember || !symptoms.trim()}
                  className="flex-1"
                >
                  {isAnalyzing ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Activity className="w-4 h-4 mr-2" />
                      Analyze Symptoms
                    </>
                  )}
                </Button>
                {analysis && (
                  <Button variant="outline" onClick={resetForm}>
                    New Analysis
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Instructions */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="w-5 h-5" />
                How to Use
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-medium">1</div>
                  <div>
                    <p className="font-medium">Select Family Member</p>
                    <p className="text-sm text-gray-600">Choose who is experiencing the symptoms</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-medium">2</div>
                  <div>
                    <p className="font-medium">Describe Symptoms</p>
                    <p className="text-sm text-gray-600">Be as detailed as possible for better analysis</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-medium">3</div>
                  <div>
                    <p className="font-medium">Add Duration</p>
                    <p className="text-sm text-gray-600">How long have symptoms been present?</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-medium">4</div>
                  <div>
                    <p className="font-medium">Get Analysis</p>
                    <p className="text-sm text-gray-600">Receive AI-powered health insights</p>
                  </div>
                </div>
              </div>

              <Alert>
                <AlertTriangle className="w-4 h-4" />
                <AlertDescription>
                  This is not a substitute for professional medical advice. Always consult with healthcare providers for medical concerns.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Analysis Results */}
      {analysis && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="w-5 h-5" />
                    Analysis Results
                  </CardTitle>
                  <CardDescription>
                    AI-powered symptom analysis and recommendations
                  </CardDescription>
                </div>
                <div className={`flex items-center gap-2 px-3 py-1 rounded-full ${getSeverityColor(analysis.severity)}`}>
                  {getSeverityIcon(analysis.severity)}
                  <span className="font-medium capitalize">{analysis.severity} Severity</span>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4" />
                    Possible Conditions
                  </h3>
                  <div className="space-y-2">
                    {analysis.possible_conditions.map((condition, index) => (
                      <div key={index} className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span>{condition}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    Recommended Actions
                  </h3>
                  <div className="space-y-2">
                    {analysis.recommendations.map((recommendation, index) => (
                      <div key={index} className="flex items-start gap-2 p-2 bg-green-50 rounded">
                        <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                        <span className="text-sm">{recommendation}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    When to See a Doctor
                  </h3>
                  <div className="space-y-2">
                    {analysis.when_to_see_doctor.map((item, index) => (
                      <div key={index} className="flex items-start gap-2 p-2 bg-orange-50 rounded">
                        <div className="w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
                        <span className="text-sm">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <Lightbulb className="w-4 h-4" />
                    Lifestyle Suggestions
                  </h3>
                  <div className="space-y-2">
                    {analysis.lifestyle_suggestions.map((suggestion, index) => (
                      <div key={index} className="flex items-start gap-2 p-2 bg-blue-50 rounded">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                        <span className="text-sm">{suggestion}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}