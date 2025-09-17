'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { 
  Users, 
  Plus, 
  Edit, 
  Trash2, 
  User,
  Calendar,
  Heart,
  AlertTriangle
} from 'lucide-react'

interface FamilyMember {
  id: string
  full_name: string
  relationship: string
  date_of_birth: string
  gender: string
  medical_conditions?: string[]
  allergies?: string[]
}

interface FamilyMemberFormData {
  full_name: string
  relationship: string
  date_of_birth: string
  gender: string
  medical_conditions: string
  allergies: string
}

export default function FamilyMembers() {
  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingMember, setEditingMember] = useState<FamilyMember | null>(null)
  const [formData, setFormData] = useState<FamilyMemberFormData>({
    full_name: '',
    relationship: '',
    date_of_birth: '',
    gender: '',
    medical_conditions: '',
    allergies: ''
  })

  useEffect(() => {
    fetchFamilyMembers()
  }, [])

  const fetchFamilyMembers = async () => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Mock data
      setFamilyMembers([
        {
          id: '1',
          full_name: 'John Doe',
          relationship: 'self',
          date_of_birth: '1990-01-15',
          gender: 'male',
          medical_conditions: ['Hypertension'],
          allergies: ['Peanuts']
        },
        {
          id: '2',
          full_name: 'Jane Doe',
          relationship: 'spouse',
          date_of_birth: '1992-05-20',
          gender: 'female',
          medical_conditions: [],
          allergies: ['Dairy']
        },
        {
          id: '3',
          full_name: 'Child Doe',
          relationship: 'child',
          date_of_birth: '2020-03-10',
          gender: 'male',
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500))
      
      const medicalConditions = formData.medical_conditions
        .split(',')
        .map(s => s.trim())
        .filter(s => s.length > 0)
      
      const allergies = formData.allergies
        .split(',')
        .map(s => s.trim())
        .filter(s => s.length > 0)

      if (editingMember) {
        // Update existing member
        setFamilyMembers(prev => prev.map(member => 
          member.id === editingMember.id 
            ? {
                ...member,
                full_name: formData.full_name,
                relationship: formData.relationship,
                date_of_birth: formData.date_of_birth,
                gender: formData.gender,
                medical_conditions: medicalConditions,
                allergies: allergies
              }
            : member
        ))
      } else {
        // Add new member
        const newMember: FamilyMember = {
          id: Date.now().toString(),
          full_name: formData.full_name,
          relationship: formData.relationship,
          date_of_birth: formData.date_of_birth,
          gender: formData.gender,
          medical_conditions: medicalConditions,
          allergies: allergies
        }
        setFamilyMembers(prev => [...prev, newMember])
      }

      resetForm()
      setIsDialogOpen(false)
    } catch (error) {
      console.error('Failed to save family member:', error)
    }
  }

  const handleEdit = (member: FamilyMember) => {
    setEditingMember(member)
    setFormData({
      full_name: member.full_name,
      relationship: member.relationship,
      date_of_birth: member.date_of_birth,
      gender: member.gender,
      medical_conditions: member.medical_conditions?.join(', ') || '',
      allergies: member.allergies?.join(', ') || ''
    })
    setIsDialogOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this family member?')) return

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500))
      setFamilyMembers(prev => prev.filter(member => member.id !== id))
    } catch (error) {
      console.error('Failed to delete family member:', error)
    }
  }

  const resetForm = () => {
    setEditingMember(null)
    setFormData({
      full_name: '',
      relationship: '',
      date_of_birth: '',
      gender: '',
      medical_conditions: '',
      allergies: ''
    })
  }

  const getAge = (dateOfBirth: string) => {
    const birth = new Date(dateOfBirth)
    const today = new Date()
    let age = today.getFullYear() - birth.getFullYear()
    const monthDiff = today.getMonth() - birth.getMonth()
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--
    }
    return age
  }

  const getRelationshipColor = (relationship: string) => {
    switch (relationship) {
      case 'self': return 'bg-blue-100 text-blue-800'
      case 'spouse': return 'bg-pink-100 text-pink-800'
      case 'child': return 'bg-green-100 text-green-800'
      case 'parent': return 'bg-purple-100 text-purple-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="h-8 bg-gray-200 rounded animate-pulse"></div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[...Array(3)].map((_, i) => (
            <Card key={i}>
              <CardHeader>
                <div className="h-6 bg-gray-200 rounded animate-pulse"></div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
                  <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
                  <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
                </div>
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
          <h1 className="text-3xl font-bold text-gray-900">Family Members</h1>
          <p className="text-gray-600 mt-1">Manage your family health profiles</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2" onClick={resetForm}>
              <Plus className="w-4 h-4" />
              Add Member
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>
                {editingMember ? 'Edit Family Member' : 'Add Family Member'}
              </DialogTitle>
              <DialogDescription>
                Create or update a family member's health profile
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="full_name">Full Name *</Label>
                  <Input
                    id="full_name"
                    value={formData.full_name}
                    onChange={(e) => setFormData(prev => ({ ...prev, full_name: e.target.value }))}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="relationship">Relationship *</Label>
                  <Select value={formData.relationship} onValueChange={(value) => setFormData(prev => ({ ...prev, relationship: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select relationship" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="self">Self</SelectItem>
                      <SelectItem value="spouse">Spouse</SelectItem>
                      <SelectItem value="child">Child</SelectItem>
                      <SelectItem value="parent">Parent</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="date_of_birth">Date of Birth *</Label>
                  <Input
                    id="date_of_birth"
                    type="date"
                    value={formData.date_of_birth}
                    onChange={(e) => setFormData(prev => ({ ...prev, date_of_birth: e.target.value }))}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="gender">Gender *</Label>
                  <Select value={formData.gender} onValueChange={(value) => setFormData(prev => ({ ...prev, gender: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <Label htmlFor="medical_conditions">Medical Conditions</Label>
                <Textarea
                  id="medical_conditions"
                  placeholder="Enter medical conditions separated by commas"
                  value={formData.medical_conditions}
                  onChange={(e) => setFormData(prev => ({ ...prev, medical_conditions: e.target.value }))}
                />
              </div>
              <div>
                <Label htmlFor="allergies">Allergies</Label>
                <Textarea
                  id="allergies"
                  placeholder="Enter allergies separated by commas"
                  value={formData.allergies}
                  onChange={(e) => setFormData(prev => ({ ...prev, allergies: e.target.value }))}
                />
              </div>
              <div className="flex gap-2 pt-4">
                <Button type="submit" className="flex-1">
                  {editingMember ? 'Update Member' : 'Add Member'}
                </Button>
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Family Members Grid */}
      {familyMembers.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {familyMembers.map((member) => (
            <Card key={member.id} className="relative">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-medium text-lg">
                      {member.full_name.charAt(0)}
                    </div>
                    <div>
                      <CardTitle className="text-lg">{member.full_name}</CardTitle>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge className={getRelationshipColor(member.relationship)}>
                          {member.relationship}
                        </Badge>
                        <span className="text-sm text-gray-500">
                          {member.gender === 'male' ? '♂' : member.gender === 'female' ? '♀' : '⚥'}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleEdit(member)}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(member.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Calendar className="w-4 h-4" />
                    <span>{getAge(member.date_of_birth)} years old</span>
                  </div>
                  
                  {member.medical_conditions && member.medical_conditions.length > 0 && (
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <Heart className="w-4 h-4 text-red-500" />
                        <span className="text-sm font-medium">Medical Conditions</span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {member.medical_conditions.map((condition, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {condition}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {member.allergies && member.allergies.length > 0 && (
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <AlertTriangle className="w-4 h-4 text-orange-500" />
                        <span className="text-sm font-medium">Allergies</span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {member.allergies.map((allergy, index) => (
                          <Badge key={index} variant="destructive" className="text-xs">
                            {allergy}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {!member.medical_conditions?.length && !member.allergies?.length && (
                    <div className="text-center py-4 text-gray-500">
                      <User className="w-8 h-8 mx-auto mb-2 opacity-50" />
                      <p className="text-sm">No health information added</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="text-center py-12">
            <Users className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <h3 className="text-lg font-semibold mb-2">No family members yet</h3>
            <p className="text-gray-600 mb-4">Add your first family member to get started</p>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button onClick={resetForm}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Family Member
                </Button>
              </DialogTrigger>
            </Dialog>
          </CardContent>
        </Card>
      )}
    </div>
  )
}