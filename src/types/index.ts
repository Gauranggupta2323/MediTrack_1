export interface User {
  id: string
  email: string
  name: string
  createdAt: Date
}

export interface BloodPressureReading {
  id: string
  userId: string
  systolic: number
  diastolic: number
  date: string
  time: string
  notes?: string
  createdAt: Date
}

export interface Medication {
  id: string
  userId: string
  name: string
  dosage: string
  frequency: 'daily' | 'twice-daily' | 'weekly'
  times: string[]
  startDate: string
  endDate?: string
  isActive: boolean
  notes?: string
  createdAt: Date
}

export interface MedicationLog {
  id: string
  userId: string
  medicationId: string
  medicationName: string
  scheduledTime: string
  actualTime?: string
  status: 'taken' | 'missed' | 'skipped'
  date: string
  notes?: string
  createdAt: Date
}
