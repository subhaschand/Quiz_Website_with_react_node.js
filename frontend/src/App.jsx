import React, { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Landing from './pages/Landing'
import Register from './pages/Register'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import CreateQuiz from './pages/CreateQuiz'
import Quizzes from './pages/Quizzes'
import TakeQuiz from './pages/TakeQuiz'
import Nav from './components/Nav'

function ScrollToTop() {
  const { pathname } = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  
  return null;
}

function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-12">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">Quiz Platform</h3>
            <p className="text-gray-400">
              Create, share, and take quizzes on any topic.
              Our platform makes learning interactive and fun.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Links</h3>
            <ul className="space-y-2">
              <li><a href="/" className="text-gray-400 hover:text-white transition-colors">Home</a></li>
              <li><a href="/quizzes" className="text-gray-400 hover:text-white transition-colors">Browse Quizzes</a></li>
              <li><a href="/login" className="text-gray-400 hover:text-white transition-colors">Login</a></li>
              <li><a href="/register" className="text-gray-400 hover:text-white transition-colors">Register</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <p className="text-gray-400">
              Email: contact@quizplatform.com<br />
              Phone: (123) 456-7890
            </p>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Quiz Platform. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const location = useLocation();
  const isLanding = location.pathname === '/';
  
  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToTop />
      <Nav />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/create" element={<CreateQuiz />} />
          <Route path="/quizzes" element={<Quizzes />} />
          <Route path="/quizzes/:id" element={<TakeQuiz />} />
        </Routes>
      </main>
      {!isLanding && <Footer />}
    </div>
  )
}
