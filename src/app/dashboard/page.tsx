'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Users, 
  HeartPulse, 
  Apple, 
  FileText, 
  TrendingUp,
  Plus,
  Calendar,
  AlertTriangle,
  CheckCircle
} from 'lucide-react'
import Link from 'next/link'

interface FamilyMember {
  id: string
  full_name: string
  relationship: string
  date_of_birth: string
  gender: string
}

interface HealthRecord {
  id: string
  title: string
  record_type: string
  severity?: string
  created_at: string
}

export default function Dashboard() {
  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>([])
  const [recentRecords, setRecentRecords] = useState<HealthRecord[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true)
      try {
        // Simulate API calls - in real app, these would use the database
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

        setRecentRecords([
          {
            id: '1',
            title: 'Headache and fatigue',
            record_type: 'symptom_check',
            severity: 'medium',
            created_at: '2024-01-15'
          },
          {
            id: '2',
            title: 'Lunch meal analysis',
            record_type: 'food_analysis',
            created_at: '2024-01-14'
          },
          {
            id: '3',
            title: 'Annual checkup report',
            record_type: 'medical_upload',
            created_at: '2024-01-10'
          }
        ])
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchData()
  }, [])

  const getSeverityColor = (severity?: string) => {
    switch (severity) {
      case 'emergency': return 'bg-red-500'
      case 'high': return 'bg-orange-500'
      case 'medium': return 'bg-yellow-500'
      case 'low': return 'bg-green-500'
      default: return 'bg-gray-500'
    }
  }

  const getRecordTypeIcon = (type: string) => {
    switch (type) {
      case 'symptom_check': return <HeartPulse className="w-4 h-4" />
      case 'food_analysis': return <Apple className="w-4 h-4" />
      case 'medical_upload': return <FileText className="w-4 h-4" />
      default: return <FileText className="w-4 h-4" />
    }
  }

  const getRecordTypeColor = (type: string) => {
    switch (type) {
      case 'symptom_check': return 'text-green-600 bg-green-50'
      case 'food_analysis': return 'text-emerald-600 bg-emerald-50'
      case 'medical_upload': return 'text-teal-600 bg-teal-50'
      default: return 'text-gray-600 bg-gray-50'
    }
  }

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <Card key={i}>
              <CardHeader className="pb-2">
                <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
              </CardHeader>
              <CardContent>
                <div className="h-8 bg-gray-200 rounded animate-pulse"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Your family health overview</p>
        </div>
        <div className="flex gap-2">
          <Link href="/family-members">
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Add Member
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Family Members</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{familyMembers.length}</div>
            <p className="text-xs text-muted-foreground">
              Active profiles
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Health Records</CardTitle>
            <HeartPulse className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{recentRecords.length}</div>
            <p className="text-xs text-muted-foreground">
              Recent activities
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Food Analysis</CardTitle>
            <Apple className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">
              This month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Health Score</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">85%</div>
            <p className="text-xs text-muted-foreground">
              +2% from last month
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Family Members */}
        <Card>
          <CardHeader>
            <CardTitle>Family Members</CardTitle>
            <CardDescription>
              Your family health profiles
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {familyMembers.map((member) => (
                <div key={member.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-teal-600 rounded-full flex items-center justify-center text-white font-medium">
                      {member.full_name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-medium">{member.full_name}</p>
                      <p className="text-sm text-gray-500 capitalize">{member.relationship}</p>
                    </div>
                  </div>
                  <Badge variant="outline">
                    {member.gender === 'male' ? '♂' : member.gender === 'female' ? '♀' : '⚥'}
                  </Badge>
                </div>
              ))}
              {familyMembers.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  <Users className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p>No family members added yet</p>
                  <Link href="/family-members">
                    <Button className="mt-2" variant="outline" size="sm">
                      Add your first member
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Recent Health Records */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Health Records</CardTitle>
            <CardDescription>
              Latest health activities and analyses
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentRecords.map((record) => (
                <div key={record.id} className="flex items-start gap-3 p-3 border rounded-lg">
                  <div className={`p-2 rounded-lg ${getRecordTypeColor(record.record_type)}`}>
                    {getRecordTypeIcon(record.record_type)}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{record.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="outline" className="text-xs capitalize">
                        {record.record_type.replace('_', ' ')}
                      </Badge>
                      {record.severity && (
                        <div className="flex items-center gap-1">
                          <div className={`w-2 h-2 rounded-full ${getSeverityColor(record.severity)}`}></div>
                          <span className="text-xs text-gray-500 capitalize">{record.severity}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="text-xs text-gray-500">
                    <Calendar className="w-3 h-3 inline mr-1" />
                    {new Date(record.created_at).toLocaleDateString()}
                  </div>
                </div>
              ))}
              {recentRecords.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  <HeartPulse className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p>No health records yet</p>
                  <p className="text-sm">Start by checking symptoms or analyzing food</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>
            Common health tasks and tools
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Link href="/symptom-checker">
              <Button variant="outline" className="w-full h-20 flex flex-col gap-2">
                <HeartPulse className="w-6 h-6" />
                <span>Check Symptoms</span>
              </Button>
            </Link>
            <Link href="/voice-diagnosis">
              <Button variant="outline" className="w-full h-20 flex flex-col gap-2">
                <div className="w-6 h-6 bg-gradient-to-br from-green-500 to-teal-600 rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                </div>
                <span>Voice Diagnosis</span>
              </Button>
            </Link>
            <Link href="/food-analysis">
              <Button variant="outline" className="w-full h-20 flex flex-col gap-2">
                <Apple className="w-6 h-6" />
                <span>Analyze Food</span>
              </Button>
            </Link>
            <Link href="/upload-analysis">
              <Button variant="outline" className="w-full h-20 flex flex-col gap-2">
                <FileText className="w-6 h-6" />
                <span>Upload Reports</span>
                <Badge variant="secondary" className="text-xs">Pro</Badge>
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}