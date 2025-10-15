import React, { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'

export default function Nav() {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem('token');
  const username = localStorage.getItem('username');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    navigate('/');
  }

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="container flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2 animate-fade-in">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
            Q
          </div>
          <span className={`text-xl font-bold ${scrolled ? 'text-gray-800' : 'text-gray-800'}`}>
            QuizPro
          </span>
        </Link>
        
        {/* Mobile menu button */}
        <button 
          className="md:hidden text-gray-600 focus:outline-none"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileMenuOpen 
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            }
          </svg>
        </button>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-6">
          <NavLink to="/quizzes" active={location.pathname === '/quizzes'}>Browse Quizzes</NavLink>
          
          {token ? (
            <>
              <NavLink to="/dashboard" active={location.pathname === '/dashboard'}>Dashboard</NavLink>
              <button 
                onClick={logout} 
                className="text-gray-600 hover:text-red-500 transition-colors duration-200 text-sm font-medium"
              >
                Logout
              </button>
              <div className="px-4 py-1 bg-blue-100 rounded-full text-blue-800 font-medium text-sm animate-fade-in">
                {username}
              </div>
            </>
          ) : (
            <>
              <NavLink to="/login" active={location.pathname === '/login'}>Login</NavLink>
              <Link 
                to="/register" 
                className="px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-md text-sm font-medium hover:shadow-lg transition-all duration-200"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
      
      {/* Mobile Navigation */}
      <div 
        className={`md:hidden absolute top-full left-0 right-0 bg-white shadow-lg transition-all duration-300 overflow-hidden ${
          mobileMenuOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="container py-4 flex flex-col space-y-4">
          <MobileNavLink to="/quizzes">Browse Quizzes</MobileNavLink>
          
          {token ? (
            <>
              <MobileNavLink to="/dashboard">Dashboard</MobileNavLink>
              <div className="px-4 py-2 bg-blue-100 rounded-md text-blue-800 font-medium text-sm">
                {username}
              </div>
              <button 
                onClick={logout} 
                className="px-4 py-2 text-red-500 text-left text-sm font-medium"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <MobileNavLink to="/login">Login</MobileNavLink>
              <MobileNavLink to="/register" special>Register</MobileNavLink>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}

function NavLink({ to, active, children }) {
  return (
    <Link 
      to={to} 
      className={`relative text-sm font-medium transition-colors duration-200
        ${active 
          ? 'text-blue-600' 
          : 'text-gray-600 hover:text-blue-600'
        }
      `}
    >
      {children}
      {active && (
        <span className="absolute left-0 right-0 bottom-0 h-0.5 bg-blue-600 rounded animate-fade-in"></span>
      )}
    </Link>
  )
}

function MobileNavLink({ to, special, children }) {
  return (
    <Link 
      to={to} 
      className={
        special 
          ? "px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-md text-sm font-medium" 
          : "px-4 py-2 text-gray-800 hover:bg-gray-100 rounded-md text-sm font-medium"
      }
    >
      {children}
    </Link>
  )
}
