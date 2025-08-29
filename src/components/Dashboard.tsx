'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { useNotification } from '@/contexts/NotificationContext'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Heart, Pill, Plus, LogOut, Activity, Calendar, Clock, TrendingUp, Bell } from 'lucide-react'
import { BloodPressureReading, Medication, MedicationLog } from '@/types'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

export default function Dashboard() {
  const { user, logout } = useAuth()
  const { permission, requestPermission, showNotification } = useNotification()
  
  // State for Blood Pressure
  const [bpReadings, setBpReadings] = useState<BloodPressureReading[]>([])
  const [systolic, setSystolic] = useState('')
  const [diastolic, setDiastolic] = useState('')
  const [bpNotes, setBpNotes] = useState('')
  
  // State for Medications
  const [medications, setMedications] = useState<Medication[]>([])
  const [medicationLogs, setMedicationLogs] = useState<MedicationLog[]>([])
  const [newMedName, setNewMedName] = useState('')
  const [newMedDosage, setNewMedDosage] = useState('')
  const [newMedTime, setNewMedTime] = useState('')
  
  // UI State
  const [activeTab, setActiveTab] = useState<'overview' | 'blood-pressure' | 'medications'>('overview')

  useEffect(() => {
    // Request notification permission on load
    if (permission === 'default') {
      requestPermission()
    }
    
    // Load demo data
    loadDemoData()
    
    // Set up medication reminders
    setupMedicationReminders()
  }, [])

  const loadDemoData = () => {
    // Demo blood pressure readings
    const demoReadings: BloodPressureReading[] = [
      {
        id: '1',
        userId: user?.uid || '',
        systolic: 120,
        diastolic: 80,
        date: '2025-08-29',
        time: '08:00',
        notes: 'Morning reading',
        createdAt: new Date()
      },
      {
        id: '2',
        userId: user?.uid || '',
        systolic: 125,
        diastolic: 82,
        date: '2025-08-28',
        time: '08:00',
        notes: 'Slightly elevated',
        createdAt: new Date()
      },
      {
        id: '3',
        userId: user?.uid || '',
        systolic: 118,
        diastolic: 78,
        date: '2025-08-27',
        time: '08:00',
        notes: 'Good reading',
        createdAt: new Date()
      }
    ]
    setBpReadings(demoReadings)

    // Demo medications
    const demoMedications: Medication[] = [
      {
        id: '1',
        userId: user?.uid || '',
        name: 'Lisinopril',
        dosage: '10mg',
        frequency: 'daily',
        times: ['08:00'],
        startDate: '2025-08-01',
        isActive: true,
        notes: 'Take with breakfast',
        createdAt: new Date()
      },
      {
        id: '2',
        userId: user?.uid || '',
        name: 'Metformin',
        dosage: '500mg',
        frequency: 'twice-daily',
        times: ['08:00', '20:00'],
        startDate: '2025-08-01',
        isActive: true,
        notes: 'Take with meals',
        createdAt: new Date()
      }
    ]
    setMedications(demoMedications)
  }

  const setupMedicationReminders = () => {
    // Set up reminders every minute for demo purposes
    setInterval(() => {
      medications.forEach(med => {
        if (med.isActive) {
          const now = new Date()
          const currentTime = now.toTimeString().slice(0, 5)
          
          // For demo, trigger notification every 30 seconds
          if (now.getSeconds() === 0 || now.getSeconds() === 30) {
            showNotification(`Medication Reminder: ${med.name}`, {
              body: `Time to take your ${med.dosage} ${med.name}`,
              icon: '/pill-icon.png'
            })
          }
        }
      })
    }, 30000) // Check every 30 seconds for demo
  }

  const addBloodPressureReading = () => {
    if (!systolic || !diastolic) return

    const newReading: BloodPressureReading = {
      id: Date.now().toString(),
      userId: user?.uid || '',
      systolic: parseInt(systolic),
      diastolic: parseInt(diastolic),
      date: new Date().toISOString().split('T')[0],
      time: new Date().toTimeString().slice(0, 5),
      notes: bpNotes,
      createdAt: new Date()
    }

    setBpReadings([newReading, ...bpReadings])
    setSystolic('')
    setDiastolic('')
    setBpNotes('')
  }

  const addMedication = () => {
    if (!newMedName || !newMedDosage || !newMedTime) return

    const newMed: Medication = {
      id: Date.now().toString(),
      userId: user?.uid || '',
      name: newMedName,
      dosage: newMedDosage,
      frequency: 'daily',
      times: [newMedTime],
      startDate: new Date().toISOString().split('T')[0],
      isActive: true,
      createdAt: new Date()
    }

    setMedications([...medications, newMed])
    setNewMedName('')
    setNewMedDosage('')
    setNewMedTime('')
  }

  const markMedicationTaken = (medicationId: string, medicationName: string) => {
    const log: MedicationLog = {
      id: Date.now().toString(),
      userId: user?.uid || '',
      medicationId,
      medicationName,
      scheduledTime: new Date().toTimeString().slice(0, 5),
      actualTime: new Date().toTimeString().slice(0, 5),
      status: 'taken',
      date: new Date().toISOString().split('T')[0],
      createdAt: new Date()
    }

    setMedicationLogs([log, ...medicationLogs])
    showNotification('Medication Logged', {
      body: `${medicationName} marked as taken`,
    })
  }

  const getBloodPressureStatus = (systolic: number, diastolic: number) => {
    if (systolic < 120 && diastolic < 80) return { status: 'Normal', color: 'text-green-600' }
    if (systolic < 130 && diastolic < 80) return { status: 'Elevated', color: 'text-yellow-600' }
    if (systolic < 140 || diastolic < 90) return { status: 'High Stage 1', color: 'text-orange-600' }
    return { status: 'High Stage 2', color: 'text-red-600' }
  }

  const chartData = bpReadings.slice(0, 10).reverse().map(reading => ({
    date: reading.date.slice(5),
    systolic: reading.systolic,
    diastolic: reading.diastolic
  }))

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Heart className="h-8 w-8 text-blue-600 mr-3" />
              <h1 className="text-2xl font-bold text-gray-900">MediTrack</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-700">Welcome, {user?.email}</span>
              <Button onClick={logout} variant="outline" size="sm">
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            {[
              { id: 'overview', label: 'Overview', icon: Activity },
              { id: 'blood-pressure', label: 'Blood Pressure', icon: Heart },
              { id: 'medications', label: 'Medications', icon: Pill }
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id as any)}
                className={`flex items-center px-3 py-4 text-sm font-medium border-b-2 ${
                  activeTab === id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <Icon className="h-4 w-4 mr-2" />
                {label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <Heart className="h-8 w-8 text-red-500" />
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Latest BP</p>
                      <p className="text-2xl font-bold text-gray-900">
                        {bpReadings[0] ? `${bpReadings[0].systolic}/${bpReadings[0].diastolic}` : '--/--'}
                      </p>
                      {bpReadings[0] && (
                        <p className={`text-sm ${getBloodPressureStatus(bpReadings[0].systolic, bpReadings[0].diastolic).color}`}>
                          {getBloodPressureStatus(bpReadings[0].systolic, bpReadings[0].diastolic).status}
                        </p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <Pill className="h-8 w-8 text-blue-500" />
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Active Medications</p>
                      <p className="text-2xl font-bold text-gray-900">{medications.filter(m => m.isActive).length}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <TrendingUp className="h-8 w-8 text-green-500" />
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Compliance Rate</p>
                      <p className="text-2xl font-bold text-gray-900">95%</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Charts */}
            <Card>
              <CardHeader>
                <CardTitle>Blood Pressure Trend</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis />
                      <Tooltip />
                      <Line type="monotone" dataKey="systolic" stroke="#ef4444" name="Systolic" />
                      <Line type="monotone" dataKey="diastolic" stroke="#3b82f6" name="Diastolic" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {medicationLogs.slice(0, 3).map(log => (
                    <div key={log.id} className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                      <div className="flex items-center">
                        <Pill className="h-4 w-4 text-green-600 mr-3" />
                        <span className="text-sm">Took {log.medicationName}</span>
                      </div>
                      <span className="text-xs text-gray-500">{log.actualTime}</span>
                    </div>
                  ))}
                  {bpReadings.slice(0, 2).map(reading => (
                    <div key={reading.id} className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                      <div className="flex items-center">
                        <Heart className="h-4 w-4 text-blue-600 mr-3" />
                        <span className="text-sm">BP Reading: {reading.systolic}/{reading.diastolic}</span>
                      </div>
                      <span className="text-xs text-gray-500">{reading.time}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === 'blood-pressure' && (
          <div className="space-y-6">
            {/* Add Reading Form */}
            <Card>
              <CardHeader>
                <CardTitle>Record Blood Pressure</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <Input
                    type="number"
                    placeholder="Systolic"
                    value={systolic}
                    onChange={(e) => setSystolic(e.target.value)}
                  />
                  <Input
                    type="number"
                    placeholder="Diastolic"
                    value={diastolic}
                    onChange={(e) => setDiastolic(e.target.value)}
                  />
                  <Input
                    placeholder="Notes (optional)"
                    value={bpNotes}
                    onChange={(e) => setBpNotes(e.target.value)}
                  />
                  <Button onClick={addBloodPressureReading}>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Reading
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Readings History */}
            <Card>
              <CardHeader>
                <CardTitle>Reading History</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {bpReadings.map(reading => {
                    const status = getBloodPressureStatus(reading.systolic, reading.diastolic)
                    return (
                      <div key={reading.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-4">
                          <Heart className="h-5 w-5 text-red-500" />
                          <div>
                            <p className="font-medium">{reading.systolic}/{reading.diastolic} mmHg</p>
                            <p className={`text-sm ${status.color}`}>{status.status}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-600">{reading.date}</p>
                          <p className="text-sm text-gray-500">{reading.time}</p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === 'medications' && (
          <div className="space-y-6">
            {/* Add Medication Form */}
            <Card>
              <CardHeader>
                <CardTitle>Add Medication</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <Input
                    placeholder="Medication name"
                    value={newMedName}
                    onChange={(e) => setNewMedName(e.target.value)}
                  />
                  <Input
                    placeholder="Dosage (e.g., 10mg)"
                    value={newMedDosage}
                    onChange={(e) => setNewMedDosage(e.target.value)}
                  />
                  <Input
                    type="time"
                    value={newMedTime}
                    onChange={(e) => setNewMedTime(e.target.value)}
                  />
                  <Button onClick={addMedication}>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Medication
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Medications List */}
            <Card>
              <CardHeader>
                <CardTitle>Your Medications</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {medications.map(medication => (
                    <div key={medication.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <Pill className="h-5 w-5 text-blue-500" />
                        <div>
                          <p className="font-medium">{medication.name}</p>
                          <p className="text-sm text-gray-600">{medication.dosage} • {medication.times.join(', ')}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button
                          size="sm"
                          onClick={() => markMedicationTaken(medication.id, medication.name)}
                        >
                          Mark as Taken
                        </Button>
                        {permission === 'granted' && (
                          <Bell className="h-4 w-4 text-green-500" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Notification Settings */}
            <Card>
              <CardHeader>
                <CardTitle>Notification Settings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Browser Notifications</p>
                    <p className="text-sm text-gray-600">
                      Status: {permission === 'granted' ? 'Enabled' : permission === 'denied' ? 'Denied' : 'Not enabled'}
                    </p>
                  </div>
                  {permission !== 'granted' && (
                    <Button onClick={requestPermission}>
                      Enable Notifications
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </main>
    </div>
  )
}
