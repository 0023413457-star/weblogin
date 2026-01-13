import { useState, useEffect } from 'react'
import './App.css'
import Login from './pages/Login'
import Register from './pages/Register'
import Home from './pages/Home'

export default function App() {
  const [page, setPage] = useState('login')
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Check nếu có user lưu trong localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
      setPage('home')
    }
    setLoading(false)
  }, [])

  const handleLoginSuccess = (userData) => {
    setUser(userData)
    localStorage.setItem('currentUser', JSON.stringify(userData))
    setPage('home')
  }

  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem('currentUser')
    setPage('login')
  }

  const handleNavigate = (newPage) => {
    setPage(newPage)
  }

  if (loading) {
    return <div className="loading-container">Đang tải...</div>
  }

  return (
    <div className="app-container">
      {page === 'login' && (
        <Login 
          onSuccess={handleLoginSuccess} 
          onRegisterClick={() => setPage('register')}
        />
      )}
      {page === 'register' && (
        <Register 
          onSuccess={handleLoginSuccess}
          onLoginClick={() => setPage('login')}
        />
      )}
      {page === 'home' && user && (
        <Home 
          user={user} 
          onLogout={handleLogout}
        />
      )}
    </div>
  )
}
