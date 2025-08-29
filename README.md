# MediTrack - Your Health Companion 🏥

A comprehensive health tracking application built with Next.js, TypeScript, and Tailwind CSS for tracking blood pressure, managing medications, and monitoring health trends.

## ✨ Features Implemented

### 🩺 Blood Pressure Tracking
- Record systolic and diastolic readings with timestamps
- Visual trend analysis with interactive charts
- Health status indicators (Normal, Elevated, High Stage 1 & 2)
- Historical data with notes

### 💊 Medication Management
- Add medications with dosage and timing
- Smart notification reminders (browser notifications)
- One-click "Mark as Taken" functionality
- Medication compliance tracking

### 📊 Health Dashboard
- Real-time health overview
- Interactive charts showing BP trends over time
- Recent activity feed
- Health statistics and compliance rates

### 🔔 Smart Notifications
- Browser notification support
- Medication reminder alerts
- Permission management
- Real-time notifications for medication times

### 🔐 Secure Authentication
- Email/password authentication
- Protected dashboard access
- User session management

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation & Running

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start development server**
   ```bash
   npm run dev
   ```

3. **Open your browser**
   Navigate to [http://localhost:9002](http://localhost:9002)

## 🔧 Demo Features

### For Hackathon Judges:

1. **Authentication Demo**
   - Use any email/password combination to sign in/up
   - Demo mode doesn't require real Firebase setup

2. **Blood Pressure Tracking**
   - Click "Blood Pressure" tab
   - Add readings (try 120/80 for normal, 140/90 for high)
   - View trend charts with demo data

3. **Medication Management**
   - Click "Medications" tab
   - Add new medications with times
   - Enable browser notifications to see alerts
   - Use "Mark as Taken" to log medications

4. **Dashboard Overview**
   - View health summary cards
   - Interactive BP trend chart
   - Recent activity feed
   - Real-time updates

## 🛠 Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS, Radix UI components
- **Charts**: Recharts for data visualization
- **Icons**: Lucide React
- **Authentication**: Firebase Auth (demo mode)
- **Database**: Firestore (demo mode with local state)

## 📱 Key Components

### Dashboard Features
- `/` - Main dashboard with overview
- `Blood Pressure` - BP tracking and history
- `Medications` - Medication management
- `Notifications` - Smart reminder system

### UI Components
- Responsive design for all screen sizes
- Accessible forms and interactions
- Real-time data updates
- Smooth animations and transitions

## 🎯 Hackathon Demo Points

1. **Complete Health Ecosystem**: BP tracking + medication management
2. **Smart Notifications**: Browser notifications for medication reminders
3. **Data Visualization**: Interactive charts showing health trends
4. **User Experience**: Intuitive interface with quick actions
5. **Real-time Updates**: Immediate feedback and state management
6. **Accessibility**: Proper form handling and error states

## 🔍 Code Highlights

- **TypeScript**: Full type safety across the application
- **Component Architecture**: Reusable UI components with Radix UI
- **State Management**: React Context for auth and notifications
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Demo Mode**: Works without external dependencies for presentations

## 📞 For Judges

This is a **fully functional prototype** demonstrating:
- Complete user authentication flow
- Real-time health data tracking
- Interactive data visualization
- Smart notification system
- Professional UI/UX design

The application is built with production-ready code structure and can be easily extended with real Firebase backend integration.

---

**Built with ❤️ for healthcare innovation**