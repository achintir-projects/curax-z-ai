'use client'

import { useState, useEffect, useRef } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import { 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX,
  User,
  AlertTriangle,
  CheckCircle,
  Clock,
  Activity,
  Loader2,
  Pause,
  Play
} from 'lucide-react'

interface VoiceState {
  status: 'idle' | 'listening_symptoms' | 'asking_duration' | 'listening_duration' | 'asking_severity' | 'listening_severity' | 'analyzing' | 'presenting'
  transcript: string
  symptoms: string
  duration: string
  severity: string
  aiResponse: string
  isListening: boolean
  isSpeaking: boolean
}

interface VoiceAnalysis {
  possible_conditions: string[]
  severity: 'low' | 'medium' | 'high' | 'emergency'
  recommendations: string[]
  when_to_see_doctor: string[]
  lifestyle_suggestions: string[]
}

export default function VoiceDiagnosis() {
  const [voiceState, setVoiceState] = useState<VoiceState>({
    status: 'idle',
    transcript: '',
    symptoms: '',
    duration: '',
    severity: '',
    aiResponse: '',
    isListening: false,
    isSpeaking: false
  })
  const [analysis, setAnalysis] = useState<VoiceAnalysis | null>(null)
  const [selectedMember, setSelectedMember] = useState('')
  const [familyMembers, setFamilyMembers] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const recognitionRef = useRef<any>(null)
  const synthesisRef = useRef<SpeechSynthesis | null>(null)

  useEffect(() => {
    fetchFamilyMembers()
    initializeSpeechRecognition()
    initializeSpeechSynthesis()
    
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop()
      }
      if (synthesisRef.current) {
        synthesisRef.current.cancel()
      }
    }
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

  const initializeSpeechRecognition = () => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
      if (SpeechRecognition) {
        recognitionRef.current = new SpeechRecognition()
        recognitionRef.current.continuous = false
        recognitionRef.current.interimResults = true
        recognitionRef.current.lang = 'en-US'

        recognitionRef.current.onresult = (event: any) => {
          const transcript = Array.from(event.results)
            .map((result: any) => result[0])
            .map((result) => result.transcript)
            .join('')
          
          setVoiceState(prev => ({ ...prev, transcript }))
        }

        recognitionRef.current.onend = () => {
          setVoiceState(prev => ({ ...prev, isListening: false }))
          handleSpeechEnd()
        }

        recognitionRef.current.onerror = (event: any) => {
          console.error('Speech recognition error:', event.error)
          setVoiceState(prev => ({ ...prev, isListening: false }))
        }
      }
    }
  }

  const initializeSpeechSynthesis = () => {
    if (typeof window !== 'undefined') {
      synthesisRef.current = window.speechSynthesis
    }
  }

  const speak = (text: string, callback?: () => void) => {
    if (!synthesisRef.current) return

    setVoiceState(prev => ({ ...prev, isSpeaking: true }))
    
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.rate = 0.9
    utterance.pitch = 1
    utterance.volume = 1

    utterance.onend = () => {
      setVoiceState(prev => ({ ...prev, isSpeaking: false }))
      if (callback) callback()
    }

    utterance.onerror = () => {
      setVoiceState(prev => ({ ...prev, isSpeaking: false }))
    }

    synthesisRef.current.speak(utterance)
  }

  const startListening = () => {
    if (recognitionRef.current && !voiceState.isListening) {
      recognitionRef.current.start()
      setVoiceState(prev => ({ ...prev, isListening: true, transcript: '' }))
    }
  }

  const stopListening = () => {
    if (recognitionRef.current && voiceState.isListening) {
      recognitionRef.current.stop()
    }
  }

  const handleSpeechEnd = () => {
    const { status, transcript } = voiceState

    switch (status) {
      case 'listening_symptoms':
        if (transcript.trim()) {
          setVoiceState(prev => ({ 
            ...prev, 
            symptoms: transcript,
            status: 'asking_duration',
            transcript: ''
          }))
          speak('How long have you been experiencing these symptoms?', () => {
            setVoiceState(prev => ({ ...prev, status: 'listening_duration' }))
            setTimeout(startListening, 500)
          })
        }
        break

      case 'listening_duration':
        if (transcript.trim()) {
          setVoiceState(prev => ({ 
            ...prev, 
            duration: transcript,
            status: 'asking_severity',
            transcript: ''
          }))
          speak('On a scale of 1 to 10, how severe are your symptoms?', () => {
            setVoiceState(prev => ({ ...prev, status: 'listening_severity' }))
            setTimeout(startListening, 500)
          })
        }
        break

      case 'listening_severity':
        if (transcript.trim()) {
          setVoiceState(prev => ({ 
            ...prev, 
            severity: transcript,
            status: 'analyzing',
            transcript: ''
          }))
          analyzeSymptoms()
        }
        break
    }
  }

  const startVoiceDiagnosis = () => {
    if (!selectedMember) {
      alert('Please select a family member first')
      return
    }

    setVoiceState(prev => ({ 
      ...prev, 
      status: 'listening_symptoms',
      symptoms: '',
      duration: '',
      severity: '',
      transcript: '',
      aiResponse: ''
    }))
    setAnalysis(null)

    speak('Hello! I am your AI health assistant. Please describe the symptoms you are experiencing.', () => {
      setTimeout(startListening, 500)
    })
  }

  const analyzeSymptoms = async () => {
    speak('Analyzing your symptoms. Please wait a moment.')

    try {
      // Simulate AI analysis
      await new Promise(resolve => setTimeout(resolve, 3000))
      
      // Mock AI response
      const mockAnalysis: VoiceAnalysis = {
        possible_conditions: [
          'Common Cold',
          'Seasonal Allergies',
          'Mild Flu'
        ],
        severity: 'low',
        recommendations: [
          'Rest and stay hydrated',
          'Use over-the-counter pain relievers',
          'Monitor your temperature',
          'Get plenty of sleep'
        ],
        when_to_see_doctor: [
          'If symptoms persist for more than 7 days',
          'If fever exceeds 101°F (38.3°C)',
          'If difficulty breathing occurs',
          'If symptoms worsen suddenly'
        ],
        lifestyle_suggestions: [
          'Drink warm fluids',
          'Use a humidifier',
          'Avoid strenuous activity',
          'Eat vitamin C rich foods'
        ]
      }
      
      setAnalysis(mockAnalysis)
      setVoiceState(prev => ({ ...prev, status: 'presenting' }))
      
      const responseText = `Based on your symptoms of ${voiceState.symptoms} for ${voiceState.duration}, with a severity level of ${voiceState.severity} out of 10, I believe you may have ${mockAnalysis.possible_conditions.join(', ')}. This appears to be a ${mockAnalysis.severity} severity condition. I recommend ${mockAnalysis.recommendations.join(', ')}. You should see a doctor if ${mockAnalysis.when_to_see_doctor.join(', ')}. For now, try ${mockAnalysis.lifestyle_suggestions.join(', ')}.`
      
      speak(responseText)
    } catch (error) {
      console.error('Failed to analyze symptoms:', error)
      speak('I apologize, but I encountered an error while analyzing your symptoms. Please try again.')
      setVoiceState(prev => ({ ...prev, status: 'idle' }))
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

  const getStatusText = (status: string) => {
    switch (status) {
      case 'idle': return 'Ready to start'
      case 'listening_symptoms': return 'Listening for symptoms...'
      case 'asking_duration': return 'Asking about duration...'
      case 'listening_duration': return 'Listening for duration...'
      case 'asking_severity': return 'Asking about severity...'
      case 'listening_severity': return 'Listening for severity...'
      case 'analyzing': return 'Analyzing symptoms...'
      case 'presenting': return 'Presenting results...'
      default: return 'Processing...'
    }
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
        <h1 className="text-3xl font-bold text-gray-900">Voice Diagnosis</h1>
        <p className="text-gray-600 mt-1">Conversational AI for symptom analysis</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Voice Interface */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mic className="w-5 h-5" />
                Voice Conversation
              </CardTitle>
              <CardDescription>
                Speak naturally and I'll guide you through the symptom analysis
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

              {/* Microphone Button */}
              <div className="text-center">
                <Button
                  onClick={voiceState.status === 'idle' ? startVoiceDiagnosis : stopListening}
                  disabled={voiceState.status === 'analyzing' || !selectedMember}
                  size="lg"
                  className={`w-32 h-32 rounded-full ${voiceState.isListening ? 'bg-red-500 hover:bg-red-600' : 'bg-gradient-to-br from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700'}`}
                >
                  {voiceState.isListening ? (
                    <MicOff className="w-12 h-12" />
                  ) : voiceState.status === 'analyzing' ? (
                    <Loader2 className="w-12 h-12 animate-spin" />
                  ) : (
                    <Mic className="w-12 h-12" />
                  )}
                </Button>
                
                <div className="mt-4">
                  <Badge variant="outline" className="text-sm">
                    {getStatusText(voiceState.status)}
                  </Badge>
                </div>
              </div>

              {/* Live Transcript */}
              {voiceState.transcript && (
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm flex items-center gap-2">
                      {voiceState.isListening ? (
                        <Volume2 className="w-4 h-4 text-green-500" />
                      ) : (
                        <VolumeX className="w-4 h-4 text-gray-400" />
                      )}
                      Live Transcript
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-700">{voiceState.transcript}</p>
                  </CardContent>
                </Card>
              )}

              {/* Collected Information */}
              {(voiceState.symptoms || voiceState.duration || voiceState.severity) && (
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Collected Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {voiceState.symptoms && (
                      <div>
                        <span className="text-sm font-medium">Symptoms:</span>
                        <p className="text-sm text-gray-700">{voiceState.symptoms}</p>
                      </div>
                    )}
                    {voiceState.duration && (
                      <div>
                        <span className="text-sm font-medium">Duration:</span>
                        <p className="text-sm text-gray-700">{voiceState.duration}</p>
                      </div>
                    )}
                    {voiceState.severity && (
                      <div>
                        <span className="text-sm font-medium">Severity:</span>
                        <p className="text-sm text-gray-700">{voiceState.severity}/10</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}

              {/* AI Response */}
              {voiceState.aiResponse && (
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm flex items-center gap-2">
                      <Activity className="w-4 h-4 text-blue-500" />
                      AI Analysis
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-700">{voiceState.aiResponse}</p>
                  </CardContent>
                </Card>
              )}

              <div className="flex gap-2">
                {voiceState.status !== 'idle' && voiceState.status !== 'presenting' && (
                  <Button variant="outline" onClick={stopListening}>
                    <Pause className="w-4 h-4 mr-2" />
                    Pause
                  </Button>
                )}
                {voiceState.status === 'presenting' && (
                  <Button onClick={() => setVoiceState(prev => ({ ...prev, status: 'idle' }))}>
                    <Play className="w-4 h-4 mr-2" />
                    New Session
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
                <User className="w-5 h-5" />
                How It Works
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-medium">1</div>
                  <div>
                    <p className="font-medium">Select Family Member</p>
                    <p className="text-sm text-gray-600">Choose who needs diagnosis</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-medium">2</div>
                  <div>
                    <p className="font-medium">Click Microphone</p>
                    <p className="text-sm text-gray-600">Start voice conversation</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-medium">3</div>
                  <div>
                    <p className="font-medium">Answer Questions</p>
                    <p className="text-sm text-gray-600">AI will guide you through</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-medium">4</div>
                  <div>
                    <p className="font-medium">Get Analysis</p>
                    <p className="text-sm text-gray-600">Receive voice and text results</p>
                  </div>
                </div>
              </div>

              <Alert>
                <AlertTriangle className="w-4 h-4" />
                <AlertDescription>
                  This is not a substitute for professional medical advice. Always consult with healthcare providers for medical concerns.
                </AlertDescription>
              </Alert>

              <div className="text-sm text-gray-600">
                <p className="font-medium mb-2">Tips for best results:</p>
                <ul className="space-y-1 text-xs">
                  <li>• Speak clearly and at a moderate pace</li>
                  <li>• Find a quiet environment</li>
                  <li>• Describe symptoms in detail</li>
                  <li>• Answer all questions honestly</li>
                </ul>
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
                    Voice Analysis Results
                  </CardTitle>
                  <CardDescription>
                    AI-powered analysis based on your voice conversation
                  </CardDescription>
                </div>
                <div className={`flex items-center gap-2 px-3 py-1 rounded-full ${getSeverityColor(analysis.severity)}`}>
                  <AlertTriangle className="w-4 h-4" />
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
                    <Volume2 className="w-4 h-4" />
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