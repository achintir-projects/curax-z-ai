'use client'

import { useState, useEffect, useRef } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { 
  Apple, 
  Camera, 
  Upload, 
  Mic, 
  FileText,
  User,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Loader2,
  Plus,
  Trash2
} from 'lucide-react'

interface FamilyMember {
  id: string
  full_name: string
  relationship: string
  medical_conditions?: string[]
  allergies?: string[]
}

interface FoodAnalysis {
  ingredients: string[]
  allergens: string[]
  safety_ratings: {
    member_id: string
    member_name: string
    rating: 'safe' | 'caution' | 'avoid'
    reasoning: string
  }[]
  nutritional_analysis: string
  recommendations: string[]
}

interface InputMethod {
  type: 'text' | 'image' | 'camera' | 'voice'
  data: string
}

export default function FoodAnalysis() {
  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>([])
  const [selectedMembers, setSelectedMembers] = useState<string[]>([])
  const [inputMethod, setInputMethod] = useState<'text' | 'image' | 'camera' | 'voice'>('text')
  const [textInput, setTextInput] = useState('')
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysis, setAnalysis] = useState<FoodAnalysis | null>(null)
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [isCameraOpen, setIsCameraOpen] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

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
          medical_conditions: ['Hypertension'],
          allergies: ['Peanuts']
        },
        {
          id: '2',
          full_name: 'Jane Doe',
          relationship: 'spouse',
          medical_conditions: [],
          allergies: ['Dairy']
        },
        {
          id: '3',
          full_name: 'Child Doe',
          relationship: 'child',
          medical_conditions: [],
          allergies: []
        }
      ])
    } catch (error) {
      console.error('Failed to fetch family members:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setUploadedImage(e.target?.result as string)
        setInputMethod('image')
      }
      reader.readAsDataURL(file)
    }
  }

  const startCamera = async () => {
    setIsCameraOpen(true)
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true })
      if (videoRef.current) {
        videoRef.current.srcObject = stream
      }
    } catch (error) {
      console.error('Error accessing camera:', error)
      setIsCameraOpen(false)
    }
  }

  const captureImage = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas')
      canvas.width = videoRef.current.videoWidth
      canvas.height = videoRef.current.videoHeight
      const ctx = canvas.getContext('2d')
      if (ctx) {
        ctx.drawImage(videoRef.current, 0, 0)
        setUploadedImage(canvas.toDataURL())
        setInputMethod('camera')
        setIsCameraOpen(false)
        
        // Stop camera stream
        const stream = videoRef.current.srcObject as MediaStream
        stream.getTracks().forEach(track => track.stop())
      }
    }
  }

  const startVoiceRecording = () => {
    setIsRecording(true)
    // Simulate voice recording
    setTimeout(() => {
      setIsRecording(false)
      setTextInput('Grilled chicken salad with mixed greens, tomatoes, and vinaigrette dressing')
      setInputMethod('voice')
    }, 3000)
  }

  const handleAnalyze = async () => {
    if (selectedMembers.length === 0) {
      alert('Please select at least one family member')
      return
    }

    if (inputMethod === 'text' && !textInput.trim()) {
      alert('Please describe the food')
      return
    }

    if ((inputMethod === 'image' || inputMethod === 'camera') && !uploadedImage) {
      alert('Please upload or capture an image')
      return
    }

    setIsAnalyzing(true)
    try {
      // Simulate AI analysis
      await new Promise(resolve => setTimeout(resolve, 4000))
      
      // Mock AI response
      const mockAnalysis: FoodAnalysis = {
        ingredients: [
          'Grilled chicken breast',
          'Mixed greens (lettuce, spinach, arugula)',
          'Cherry tomatoes',
          'Cucumber',
          'Red onion',
          'Olive oil',
          'Balsamic vinegar',
          'Salt',
          'Pepper'
        ],
        allergens: [],
        safety_ratings: selectedMembers.map(memberId => {
          const member = familyMembers.find(m => m.id === memberId)!
          const hasAllergies = member.allergies?.some(allergy => 
            ['dairy', 'nuts', 'peanuts'].includes(allergy.toLowerCase())
          )
          
          return {
            member_id: memberId,
            member_name: member.full_name,
            rating: hasAllergies ? 'caution' : 'safe',
            reasoning: hasAllergies 
              ? 'Check dressing for dairy content. No nuts detected in the meal.'
              : 'No allergens detected. Meal is nutritionally balanced.'
          }
        }),
        nutritional_analysis: 'This meal is high in protein from chicken, rich in vitamins from mixed greens, and contains healthy fats from olive oil. Approximately 350 calories, 35g protein, 15g carbs, 18g fat.',
        recommendations: [
          'Add more colorful vegetables for increased vitamins',
          'Consider whole grains for additional fiber',
          'Perfect for lunch or light dinner',
          'Store leftovers in refrigerator within 2 hours'
        ]
      }
      
      setAnalysis(mockAnalysis)
    } catch (error) {
      console.error('Failed to analyze food:', error)
    } finally {
      setIsAnalyzing(false)
    }
  }

  const getSafetyColor = (rating: string) => {
    switch (rating) {
      case 'safe': return 'bg-green-100 text-green-800 border-green-200'
      case 'caution': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'avoid': return 'bg-red-100 text-red-800 border-red-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getSafetyIcon = (rating: string) => {
    switch (rating) {
      case 'safe': return <CheckCircle className="w-4 h-4" />
      case 'caution': return <AlertTriangle className="w-4 h-4" />
      case 'avoid': return <XCircle className="w-4 h-4" />
      default: return <AlertTriangle className="w-4 h-4" />
    }
  }

  const resetForm = () => {
    setTextInput('')
    setUploadedImage(null)
    setInputMethod('text')
    setAnalysis(null)
    setSelectedMembers([])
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
        <h1 className="text-3xl font-bold text-gray-900">Food Analysis</h1>
        <p className="text-gray-600 mt-1">Analyze food safety and nutrition for your family</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Input Section */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Apple className="w-5 h-5" />
                Food Input
              </CardTitle>
              <CardDescription>
                Choose how you want to input the food for analysis
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Family Members Selection */}
              <div>
                <Label>Family Members *</Label>
                <div className="grid gap-2 mt-2">
                  {familyMembers.map((member) => (
                    <label key={member.id} className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                      <input
                        type="checkbox"
                        checked={selectedMembers.includes(member.id)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedMembers(prev => [...prev, member.id])
                          } else {
                            setSelectedMembers(prev => prev.filter(id => id !== member.id))
                          }
                        }}
                        className="rounded"
                      />
                      <div className="flex items-center gap-3 flex-1">
                        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white text-sm">
                          {member.full_name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-medium">{member.full_name}</p>
                          <p className="text-sm text-gray-500 capitalize">{member.relationship}</p>
                        </div>
                      </div>
                      {member.allergies && member.allergies.length > 0 && (
                        <Badge variant="destructive" className="text-xs">
                          {member.allergies.length} allergies
                        </Badge>
                      )}
                    </label>
                  ))}
                </div>
              </div>

              {/* Input Method Selection */}
              <div>
                <Label>Input Method</Label>
                <div className="grid grid-cols-2 gap-3 mt-2">
                  <Button
                    variant={inputMethod === 'text' ? 'default' : 'outline'}
                    onClick={() => setInputMethod('text')}
                    className="h-20 flex flex-col gap-2"
                  >
                    <FileText className="w-6 h-6" />
                    <span className="text-sm">Text Description</span>
                  </Button>
                  <Button
                    variant={inputMethod === 'image' ? 'default' : 'outline'}
                    onClick={() => setInputMethod('image')}
                    className="h-20 flex flex-col gap-2"
                  >
                    <Upload className="w-6 h-6" />
                    <span className="text-sm">Upload Image</span>
                  </Button>
                  <Button
                    variant={inputMethod === 'camera' ? 'default' : 'outline'}
                    onClick={() => setInputMethod('camera')}
                    className="h-20 flex flex-col gap-2"
                  >
                    <Camera className="w-6 h-6" />
                    <span className="text-sm">Camera</span>
                  </Button>
                  <Button
                    variant={inputMethod === 'voice' ? 'default' : 'outline'}
                    onClick={() => setInputMethod('voice')}
                    className="h-20 flex flex-col gap-2"
                  >
                    <Mic className="w-6 h-6" />
                    <span className="text-sm">Voice Note</span>
                  </Button>
                </div>
              </div>

              {/* Input Content */}
              {inputMethod === 'text' && (
                <div>
                  <Label htmlFor="food_description">Describe the Food *</Label>
                  <Textarea
                    id="food_description"
                    placeholder="Describe the food in detail (e.g., 'Grilled chicken salad with mixed greens, tomatoes, and vinaigrette dressing')"
                    value={textInput}
                    onChange={(e) => setTextInput(e.target.value)}
                    rows={4}
                  />
                </div>
              )}

              {inputMethod === 'image' && (
                <div>
                  <Label>Upload Food Image</Label>
                  <div className="mt-2">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                    <Button
                      onClick={() => fileInputRef.current?.click()}
                      variant="outline"
                      className="w-full"
                    >
                      <Upload className="w-4 h-4 mr-2" />
                      Choose Image
                    </Button>
                    {uploadedImage && (
                      <div className="mt-4">
                        <img
                          src={uploadedImage}
                          alt="Uploaded food"
                          className="w-full max-h-64 object-cover rounded-lg"
                        />
                      </div>
                    )}
                  </div>
                </div>
              )}

              {inputMethod === 'camera' && (
                <div>
                  <Label>Capture Food Image</Label>
                  <div className="mt-2">
                    <Dialog open={isCameraOpen} onOpenChange={setIsCameraOpen}>
                      <DialogTrigger asChild>
                        <Button variant="outline" className="w-full" onClick={startCamera}>
                          <Camera className="w-4 h-4 mr-2" />
                          Open Camera
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <DialogHeader>
                          <DialogTitle>Capture Food Image</DialogTitle>
                          <DialogDescription>
                            Position the food in the camera frame and capture
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <video
                            ref={videoRef}
                            autoPlay
                            playsInline
                            className="w-full rounded-lg"
                          />
                          <div className="flex justify-center gap-2">
                            <Button onClick={captureImage}>
                              <Camera className="w-4 h-4 mr-2" />
                              Capture
                            </Button>
                            <Button variant="outline" onClick={() => setIsCameraOpen(false)}>
                              Cancel
                            </Button>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                    {uploadedImage && (
                      <div className="mt-4">
                        <img
                          src={uploadedImage}
                          alt="Captured food"
                          className="w-full max-h-64 object-cover rounded-lg"
                        />
                      </div>
                    )}
                  </div>
                </div>
              )}

              {inputMethod === 'voice' && (
                <div>
                  <Label>Voice Description</Label>
                  <div className="mt-2">
                    <Button
                      onClick={startVoiceRecording}
                      disabled={isRecording}
                      variant="outline"
                      className="w-full"
                    >
                      {isRecording ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Recording...
                        </>
                      ) : (
                        <>
                          <Mic className="w-4 h-4 mr-2" />
                          Start Recording
                        </>
                      )}
                    </Button>
                    {textInput && (
                      <div className="mt-4">
                        <Label>Transcribed Text</Label>
                        <div className="mt-2 p-3 bg-gray-50 rounded-lg">
                          <p className="text-sm">{textInput}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-2">
                <Button 
                  onClick={handleAnalyze} 
                  disabled={isAnalyzing || selectedMembers.length === 0 || (inputMethod === 'text' && !textInput.trim()) || ((inputMethod === 'image' || inputMethod === 'camera') && !uploadedImage)}
                  className="flex-1"
                >
                  {isAnalyzing ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Apple className="w-4 h-4 mr-2" />
                      Analyze Food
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
                <User className="w-5 h-5" />
                How to Use
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm font-medium">1</div>
                  <div>
                    <p className="font-medium">Select Family Members</p>
                    <p className="text-sm text-gray-600">Choose who will eat this food</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm font-medium">2</div>
                  <div>
                    <p className="font-medium">Choose Input Method</p>
                    <p className="text-sm text-gray-600">Text, image, camera, or voice</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm font-medium">3</div>
                  <div>
                    <p className="font-medium">Provide Food Details</p>
                    <p className="text-sm text-gray-600">Describe or capture the food</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm font-medium">4</div>
                  <div>
                    <p className="font-medium">Get Analysis</p>
                    <p className="text-sm text-gray-600">Safety and nutrition insights</p>
                  </div>
                </div>
              </div>

              <Alert>
                <AlertTriangle className="w-4 h-4" />
                <AlertDescription>
                  This analysis is for informational purposes only. Always consult with healthcare providers for dietary concerns.
                </AlertDescription>
              </Alert>

              <div className="text-sm text-gray-600">
                <p className="font-medium mb-2">Analysis includes:</p>
                <ul className="space-y-1 text-xs">
                  <li>• Ingredient identification</li>
                  <li>• Allergen detection</li>
                  <li>• Personalized safety ratings</li>
                  <li>• Nutritional analysis</li>
                  <li>• Dietary recommendations</li>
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
              <CardTitle className="flex items-center gap-2">
                <Apple className="w-5 h-5" />
                Food Analysis Results
              </CardTitle>
              <CardDescription>
                AI-powered food safety and nutrition analysis
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Ingredients */}
                <div>
                  <h3 className="font-semibold mb-3">Identified Ingredients</h3>
                  <div className="flex flex-wrap gap-2">
                    {analysis.ingredients.map((ingredient, index) => (
                      <Badge key={index} variant="outline" className="text-sm">
                        {ingredient}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Allergens */}
                {analysis.allergens.length > 0 && (
                  <div>
                    <h3 className="font-semibold mb-3 flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-red-500" />
                      Detected Allergens
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {analysis.allergens.map((allergen, index) => (
                        <Badge key={index} variant="destructive" className="text-sm">
                          {allergen}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {/* Safety Ratings */}
                <div>
                  <h3 className="font-semibold mb-3">Safety Ratings by Family Member</h3>
                  <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                    {analysis.safety_ratings.map((rating) => (
                      <div key={rating.member_id} className={`p-4 rounded-lg border ${getSafetyColor(rating.rating)}`}>
                        <div className="flex items-center gap-2 mb-2">
                          {getSafetyIcon(rating.rating)}
                          <span className="font-medium capitalize">{rating.rating}</span>
                        </div>
                        <p className="font-medium text-sm mb-1">{rating.member_name}</p>
                        <p className="text-xs">{rating.reasoning}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  {/* Nutritional Analysis */}
                  <div>
                    <h3 className="font-semibold mb-3">Nutritional Analysis</h3>
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <p className="text-sm">{analysis.nutritional_analysis}</p>
                    </div>
                  </div>

                  {/* Recommendations */}
                  <div>
                    <h3 className="font-semibold mb-3">Recommendations</h3>
                    <div className="space-y-2">
                      {analysis.recommendations.map((recommendation, index) => (
                        <div key={index} className="flex items-start gap-2 p-2 bg-green-50 rounded">
                          <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                          <span className="text-sm">{recommendation}</span>
                        </div>
                      ))}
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