import { useState, useEffect } from 'react'
import { Routes, Route, useNavigate, Navigate } from 'react-router-dom'
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore'
import { db } from './firebase'
import { useAuth } from './context/AuthContext'
import HomeScreen from './screens/HomeScreen'
import StudyPlannerScreen from './screens/StudyPlannerScreen'
import FocusTimerScreen from './screens/FocusTimerScreen'
import ProgressScreen from './screens/ProgressScreen'
import StudyTipsScreen from './screens/StudyTipsScreen'
import VerificationBanner from './components/VerificationBanner'
import UserAvatar from './components/UserAvatar'

function MainApp() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [tasks, setTasks] = useState([])
  const [sessions, setSessions] = useState(0)
  const [userGrade, setUserGrade] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user) {
      loadUserData()
    }
  }, [user])

  const loadUserData = async () => {
    try {
      const userDoc = await getDoc(doc(db, 'users', user.uid))
      if (userDoc.exists()) {
        const userData = userDoc.data()
        setUserGrade(userData.grade || '')
        setTasks(userData.tasks || [])
        setSessions(userData.sessions || 0)
      }
    } catch (error) {
      console.error('Error loading user data:', error)
    } finally {
      setLoading(false)
    }
  }

  const syncTasks = async (newTasks) => {
    try {
      await updateDoc(doc(db, 'users', user.uid), {
        tasks: newTasks
      })
    } catch (error) {
      console.error('Error syncing tasks:', error)
    }
  }

  const syncSessions = async (newSessions) => {
    try {
      await updateDoc(doc(db, 'users', user.uid), {
        sessions: newSessions
      })
    } catch (error) {
      console.error('Error syncing sessions:', error)
    }
  }

  const addTask = (subject, name) => {
    const newTask = {
      id: Date.now(),
      subject,
      name,
      done: false
    }
    const newTasks = [...tasks, newTask]
    setTasks(newTasks)
    syncTasks(newTasks)
  }

  const toggleTask = (id) => {
    const newTasks = tasks.map(task => 
      task.id === id ? { ...task, done: !task.done } : task
    )
    setTasks(newTasks)
    syncTasks(newTasks)
  }

  const deleteTask = (id) => {
    const newTasks = tasks.filter(task => task.id !== id)
    setTasks(newTasks)
    syncTasks(newTasks)
  }

  const incrementSessions = () => {
    const newSessions = sessions + 1
    setSessions(newSessions)
    syncSessions(newSessions)
  }

  const navigateToScreen = (screen) => {
    if (screen === 'home') {
      navigate('/app')
    } else {
      navigate(`/app/${screen}`)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-400">Loading your data...</p>
        </div>
      </div>
    )
  }

  return (
    <>
      <VerificationBanner user={user} />
      
      <div className="min-h-screen">
        <Routes>
          <Route
            path="/"
            element={
              <div>
                <div className="sticky top-0 z-50 bg-[#0f0f1a]/80 backdrop-blur-lg border-b border-gray-800">
                  <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
                    <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
                      StudyFlow
                    </h2>
                    <UserAvatar user={user} userGrade={userGrade} />
                  </div>
                </div>
                <HomeScreen 
                  navigate={navigateToScreen} 
                  tasks={tasks} 
                  sessions={sessions} 
                />
              </div>
            }
          />
          <Route
            path="/planner"
            element={
              <StudyPlannerScreen 
                navigate={navigateToScreen}
                tasks={tasks}
                addTask={addTask}
                toggleTask={toggleTask}
                deleteTask={deleteTask}
              />
            }
          />
          <Route
            path="/timer"
            element={
              <FocusTimerScreen 
                navigate={navigateToScreen}
                sessions={sessions}
                incrementSessions={incrementSessions}
              />
            }
          />
          <Route
            path="/progress"
            element={
              <ProgressScreen 
                navigate={navigateToScreen}
                tasks={tasks}
                sessions={sessions}
              />
            }
          />
          <Route
            path="/tips"
            element={
              <StudyTipsScreen 
                navigate={navigateToScreen}
                tasks={tasks}
                sessions={sessions}
              />
            }
          />
          <Route path="*" element={<Navigate to="/app" replace />} />
        </Routes>
      </div>
    </>
  )
}

export default MainApp
