'use client'

import { useAuth } from '@/contexts/AuthContext'
import Dashboard from '@/components/Dashboard'
import AuthForm from '@/components/AuthForm'

export default function Home() {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500"></div>
      </div>
    )
  }

  return user ? <Dashboard /> : <AuthForm />
}
