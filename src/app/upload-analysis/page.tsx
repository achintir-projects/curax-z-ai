'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { 
  FileText, 
  Upload, 
  User,
  AlertTriangle,
  CheckCircle,
  Clock,
  Activity,
  Loader2,
  Crown,
  Star,
  CreditCard,
  X,
  FileImage,
  File
} from 'lucide-react'

interface FamilyMember {
  id: string
  full_name: string
  relationship: string
  date_of_birth: string
  gender: string
}

interface MedicalAnalysis {
  summary: string
  key_findings: string[]
  potential_conditions: string[]
  confidence_level: 'low' | 'medium' | 'high'
  recommendations: string[]
  disclaimer: string
}

interface AnalysisHistory {
  id: string
  file_name: string
  file_type: string
  analysis_date: string
  family_member: string
  confidence_level: string
}

export default function UploadAnalysis() {
  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>([])
  const [selectedMember, setSelectedMember] = useState('')
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysis, setAnalysis] = useState<MedicalAnalysis | null>(null)
  const [analysisHistory, setAnalysisHistory] = useState<AnalysisHistory[]>([])
  const [userPlan, setUserPlan] = useState<'free' | 'basic' | 'premium'>('free')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    setIsLoading(true)
    try {
      // Simulate API calls
      await new Promise(resolve => setTimeout(resolve, 1000))
      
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

      setAnalysisHistory([
        {
          id: '1',
          file_name: 'blood_test_results.pdf',
          file_type: 'pdf',
          analysis_date: '2024-01-10',
          family_member: 'John Doe',
          confidence_level: 'high'
        },
        {
          id: '2',
          file_name: 'chest_xray.jpg',
          file_type: 'jpg',
          analysis_date: '2024-01-05',
          family_member: 'Jane Doe',
          confidence_level: 'medium'
        }
      ])

      // Simulate user plan check
      setUserPlan('free') // Change to 'premium' to test premium features
    } catch (error) {
      console.error('Failed to fetch data:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      // Check file type
      const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png']
      if (!allowedTypes.includes(file.type)) {
        alert('Please upload a PDF, JPG, or PNG file')
        return
      }
      
      // Check file size (max 10MB)
      if (file.size > 10 * 1024 * 1024) {
        alert('File size must be less than 10MB')
        return
      }
      
      setUploadedFile(file)
    }
  }

  const handleAnalyze = async () => {
    if (!selectedMember || !uploadedFile) {
      alert('Please select a family member and upload a file')
      return
    }

    setIsAnalyzing(true)
    try {
      // Simulate AI analysis
      await new Promise(resolve => setTimeout(resolve, 5000))
      
      // Mock AI response
      const mockAnalysis: MedicalAnalysis = {
        summary: 'The blood test results show normal levels for most markers. White blood cell count is slightly elevated, which may indicate a mild infection. Cholesterol levels are within normal range, but HDL (good cholesterol) could be improved. Overall, the results suggest good general health with minor areas for improvement.',
        key_findings: [
          'White blood cell count: 11.2 K/μL (slightly elevated)',
          'Hemoglobin: 14.5 g/dL (normal)',
          'Platelets: 250 K/μL (normal)',
          'Total cholesterol: 190 mg/dL (normal)',
          'HDL cholesterol: 38 mg/dL (slightly low)',
          'LDL cholesterol: 120 mg/dL (normal)',
          'Triglycerides: 150 mg/dL (normal)',
          'Fasting glucose: 95 mg/dL (normal)'
        ],
        potential_conditions: [
          'Mild infection or inflammation',
          'Borderline low HDL cholesterol',
          'Generally good cardiovascular health'
        ],
        confidence_level: 'high',
        recommendations: [
          'Follow up with healthcare provider in 2-3 weeks to recheck WBC count',
          'Increase aerobic exercise to raise HDL cholesterol',
          'Consider adding more omega-3 rich foods to diet',
          'Maintain current healthy lifestyle habits',
          'Schedule regular health checkups'
        ],
        disclaimer: 'This AI analysis is for informational purposes only and should not replace professional medical diagnosis. Always consult with qualified healthcare providers for medical concerns and treatment decisions.'
      }
      
      setAnalysis(mockAnalysis)
      
      // Add to history
      const newHistoryItem: AnalysisHistory = {
        id: Date.now().toString(),
        file_name: uploadedFile.name,
        file_type: uploadedFile.type.includes('pdf') ? 'pdf' : uploadedFile.type.includes('jpeg') ? 'jpg' : 'png',
        analysis_date: new Date().toISOString().split('T')[0],
        family_member: familyMembers.find(m => m.id === selectedMember)?.full_name || '',
        confidence_level: mockAnalysis.confidence_level
      }
      setAnalysisHistory(prev => [newHistoryItem, ...prev])
    } catch (error) {
      console.error('Failed to analyze file:', error)
    } finally {
      setIsAnalyzing(false)
    }
  }

  const getConfidenceColor = (level: string) => {
    switch (level) {
      case 'high': return 'bg-green-100 text-green-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'low': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'pdf': return <FileText className="w-8 h-8 text-red-500" />
      case 'jpg': return <FileImage className="w-8 h-8 text-blue-500" />
      case 'png': return <FileImage className="w-8 h-8 text-green-500" />
      default: return <File className="w-8 h-8 text-gray-500" />
    }
  }

  const resetForm = () => {
    setSelectedMember('')
    setUploadedFile(null)
    setAnalysis(null)
  }

  const upgradeToPremium = () => {
    // Simulate upgrade process
    alert('Redirecting to premium upgrade page...')
  }

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="h-8 bg-gray-200 rounded animate-pulse"></div>
        <div className="h-64 bg-gray-200 rounded animate-pulse"></div>
      </div>
    )
  }

  // Premium paywall
  if (userPlan !== 'premium') {
    return (
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Upload & Analysis</h1>
          <p className="text-gray-600 mt-1">AI-powered medical document analysis</p>
        </div>

        <Card className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-indigo-600/10"></div>
          <CardContent className="relative z-10 text-center py-12">
            <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Crown className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Premium Feature</h2>
            <p className="text-gray-600 mb-6 max-w-md mx-auto">
              Unlock AI-powered medical document analysis with our Premium plan. Get detailed insights from your lab reports, X-rays, and medical documents.
            </p>
            
            <div className="grid gap-4 md:grid-cols-3 max-w-2xl mx-auto mb-8">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Activity className="w-6 h-6" />
                </div>
                <h3 className="font-semibold mb-1">AI Analysis</h3>
                <p className="text-sm text-gray-600">Advanced AI interpretation of medical documents</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-2">
                  <CheckCircle className="w-6 h-6" />
                </div>
                <h3 className="font-semibold mb-1">Detailed Reports</h3>
                <p className="text-sm text-gray-600">Comprehensive analysis with confidence levels</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Star className="w-6 h-6" />
                </div>
                <h3 className="font-semibold mb-1">Unlimited Uploads</h3>
                <p className="text-sm text-gray-600">Analyze as many documents as you need</p>
              </div>
            </div>
            
            <div className="flex gap-4 justify-center">
              <Button onClick={upgradeToPremium} size="lg" className="gap-2">
                <CreditCard className="w-4 h-4" />
                Upgrade to Premium
              </Button>
              <Button variant="outline" size="lg">
                Learn More
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>What You Can Analyze</CardTitle>
            <CardDescription>
              Premium members can upload and analyze various medical documents
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="flex items-center gap-3 p-4 border rounded-lg">
                <FileText className="w-8 h-8 text-red-500" />
                <div>
                  <h3 className="font-medium">Lab Reports</h3>
                  <p className="text-sm text-gray-600">Blood tests, urine analysis, pathology reports</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 border rounded-lg">
                <FileImage className="w-8 h-8 text-blue-500" />
                <div>
                  <h3 className="font-medium">Medical Images</h3>
                  <p className="text-sm text-gray-600">X-rays, CT scans, MRI results</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 border rounded-lg">
                <File className="w-8 h-8 text-green-500" />
                <div>
                  <h3 className="font-medium">Prescriptions</h3>
                  <p className="text-sm text-gray-600">Medication lists and dosage information</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 border rounded-lg">
                <FileText className="w-8 h-8 text-purple-500" />
                <div>
                  <h3 className="font-medium">Discharge Summaries</h3>
                  <p className="text-sm text-gray-600">Hospital discharge and treatment summaries</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Upload & Analysis</h1>
          <p className="text-gray-600 mt-1">AI-powered medical document analysis</p>
        </div>
        <Badge className="gap-1">
          <Crown className="w-3 h-3" />
          Premium
        </Badge>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Upload Section */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="w-5 h-5" />
                Upload Medical Document
              </CardTitle>
              <CardDescription>
                Upload medical documents for AI analysis (PDF, JPG, PNG - max 10MB)
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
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
                <Label>Medical Document *</Label>
                <div className="mt-2">
                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={handleFileUpload}
                    className="hidden"
                    id="file-upload"
                  />
                  <label
                    htmlFor="file-upload"
                    className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-gray-400 hover:bg-gray-50"
                  >
                    {uploadedFile ? (
                      <div className="flex flex-col items-center gap-2">
                        {getFileIcon(uploadedFile.type.includes('pdf') ? 'pdf' : uploadedFile.type.includes('jpeg') ? 'jpg' : 'png')}
                        <div className="text-center">
                          <p className="text-sm font-medium">{uploadedFile.name}</p>
                          <p className="text-xs text-gray-500">{(uploadedFile.size / 1024 / 1024).toFixed(2)} MB</p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.preventDefault()
                            setUploadedFile(null)
                          }}
                          className="mt-2"
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center gap-2">
                        <Upload className="w-8 h-8 text-gray-400" />
                        <div className="text-center">
                          <p className="text-sm font-medium">Click to upload</p>
                          <p className="text-xs text-gray-500">PDF, JPG, PNG up to 10MB</p>
                        </div>
                      </div>
                    )}
                  </label>
                </div>
              </div>

              <div className="flex gap-2">
                <Button 
                  onClick={handleAnalyze} 
                  disabled={isAnalyzing || !selectedMember || !uploadedFile}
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
                      Analyze Document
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

        {/* Analysis History */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                Analysis History
              </CardTitle>
              <CardDescription>
                Recent document analyses
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {analysisHistory.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 p-3 border rounded-lg">
                    {getFileIcon(item.file_type)}
                    <div className="flex-1">
                      <p className="font-medium text-sm">{item.file_name}</p>
                      <p className="text-xs text-gray-500">{item.family_member} • {item.analysis_date}</p>
                    </div>
                    <Badge className={getConfidenceColor(item.confidence_level)}>
                      {item.confidence_level}
                    </Badge>
                  </div>
                ))}
                {analysisHistory.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    <Clock className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">No analysis history yet</p>
                  </div>
                )}
              </div>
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
                    Medical Document Analysis
                  </CardTitle>
                  <CardDescription>
                    AI-powered analysis of {uploadedFile?.name}
                  </CardDescription>
                </div>
                <div className={`flex items-center gap-2 px-3 py-1 rounded-full ${getConfidenceColor(analysis.confidence_level)}`}>
                  <CheckCircle className="w-4 h-4" />
                  <span className="font-medium capitalize">{analysis.confidence_level} Confidence</span>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Summary */}
                <div>
                  <h3 className="font-semibold mb-3">Summary</h3>
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <p className="text-sm">{analysis.summary}</p>
                  </div>
                </div>

                {/* Key Findings */}
                <div>
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <Activity className="w-4 h-4" />
                    Key Findings
                  </h3>
                  <div className="space-y-2">
                    {analysis.key_findings.map((finding, index) => (
                      <div key={index} className="flex items-start gap-2 p-2 bg-gray-50 rounded">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                        <span className="text-sm">{finding}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Potential Conditions */}
                <div>
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4" />
                    Potential Conditions
                  </h3>
                  <div className="space-y-2">
                    {analysis.potential_conditions.map((condition, index) => (
                      <div key={index} className="flex items-start gap-2 p-2 bg-yellow-50 rounded">
                        <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
                        <span className="text-sm">{condition}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  {/* Recommendations */}
                  <div>
                    <h3 className="font-semibold mb-3 flex items-center gap-2">
                      <CheckCircle className="w-4 h-4" />
                      Recommendations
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

                  {/* Disclaimer */}
                  <div>
                    <h3 className="font-semibold mb-3 flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4" />
                      Important Disclaimer
                    </h3>
                    <div className="p-4 bg-red-50 rounded-lg">
                      <p className="text-sm text-red-800">{analysis.disclaimer}</p>
                    </div>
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