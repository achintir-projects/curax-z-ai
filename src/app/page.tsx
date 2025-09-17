'use client'

import { useEffect, useState } from 'react'
import { LoginScreen } from '@/components/auth/LoginScreen'
import { AppLayout } from '@/components/layout/AppLayout'
import { MobileBottomNav } from '@/components/layout/MobileBottomNav'
import Dashboard from '@/app/dashboard/page'

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate checking authentication status
    const checkAuth = async () => {
      setIsLoading(true)
      try {
        // In a real app, this would call User.me()
        await new Promise(resolve => setTimeout(resolve, 500))
        const isAuthenticated = localStorage.getItem('curax-authenticated') === 'true'
        setIsAuthenticated(isAuthenticated)
      } catch (error) {
        console.error('Auth check failed:', error)
        setIsAuthenticated(false)
      } finally {
        setIsLoading(false)
      }
    }

    checkAuth()
  }, [])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-blue-50">
        <div className="w-8 h-8 border-4 border-green-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <LoginScreen />
  }

  return (
    <>
      <AppLayout>
        <Dashboard />
      </AppLayout>
      <MobileBottomNav />
    </>
  )
}