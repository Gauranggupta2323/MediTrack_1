// Demo Firebase service for hackathon presentation
// This provides a mock Firebase implementation that works without actual Firebase setup

export const auth = {
  currentUser: null,
  onAuthStateChanged: (callback: (user: any) => void) => {
    // Simulate user already logged in for demo
    setTimeout(() => {
      callback({
        uid: 'demo-user-123',
        email: 'demo@meditrack.com'
      })
    }, 500)
    return () => {} // unsubscribe function
  }
}

export const signInWithEmailAndPassword = async (auth: any, email: string, password: string) => {
  // Simulate sign in delay
  await new Promise(resolve => setTimeout(resolve, 1000))
  return {
    user: {
      uid: 'demo-user-123',
      email: email
    }
  }
}

export const createUserWithEmailAndPassword = async (auth: any, email: string, password: string) => {
  // Simulate sign up delay
  await new Promise(resolve => setTimeout(resolve, 1000))
  return {
    user: {
      uid: 'demo-user-' + Date.now(),
      email: email
    }
  }
}

export const signOut = async (auth: any) => {
  // Simulate sign out
  await new Promise(resolve => setTimeout(resolve, 500))
  window.location.reload()
}

export const db = {
  // Mock Firestore database
}

const app = {
  name: 'meditrack-demo'
}

export default app
