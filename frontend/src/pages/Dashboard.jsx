import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import API from '../api'

export default function Dashboard(){
  const username = localStorage.getItem('username')
  const [stats, setStats] = useState({ quizzes: 0, completions: 0 })
  const [loading, setLoading] = useState(true)
  const [recentActivity, setRecentActivity] = useState([])
  
  // Stats are simulated in this example
  useEffect(() => {
    // Simulate API call to get stats
    setTimeout(() => {
      setStats({
        quizzes: Math.floor(Math.random() * 5) + 2,
        completions: Math.floor(Math.random() * 12) + 5
      })
      
      // Simulate recent activity
      setRecentActivity([
        { type: 'create', title: 'Science Quiz', date: '2 hours ago' },
        { type: 'complete', title: 'History Trivia', score: '80%', date: '1 day ago' },
        { type: 'create', title: 'Math Challenge', date: '3 days ago' },
      ])
      
      setLoading(false)
    }, 800)
  }, [])
  
  return (
    <div className="container py-20 animate-fade-in">
      <div className="relative mb-16">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-blue-500 rounded-xl opacity-10 animate-pulse-slow"></div>
        <div className="relative glassmorphism p-8">
          <div className="flex flex-col md:flex-row items-center md:items-start justify-between">
            <div>
              <h2 className="text-4xl font-bold mb-2">
                Welcome back, <span className="text-gradient">{username}</span>
              </h2>
              <div className="divider mb-4"></div>
              <p className="text-gray-600 text-lg">Manage your quizzes and track your progress</p>
            </div>
            
            <div className="mt-6 md:mt-0 animate-float">
              <Link 
                to="/create" 
                className="btn btn-primary flex items-center py-3 px-6 text-lg"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                </svg>
                Create a New Quiz
              </Link>
            </div>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <div className="glassmorphism animate-fade-in animate-glow stagger-item">
          <div className="flex items-center p-6">
            <div className="mr-6 bg-gradient-to-br from-blue-400 to-indigo-600 p-4 rounded-xl shadow-lg flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <div>
              <div className="text-sm text-gray-500 font-medium uppercase tracking-wider">Created Quizzes</div>
              <div className="text-3xl font-bold text-gradient">
                {loading ? (
                  <div className="animate-pulse h-8 w-16 bg-gray-200 rounded"></div>
                ) : stats.quizzes}
              </div>
            </div>
          </div>
        </div>
        
        <div className="glassmorphism animate-fade-in animate-glow stagger-item">
          <div className="flex items-center p-6">
            <div className="mr-6 bg-gradient-to-br from-indigo-500 to-purple-600 p-4 rounded-xl shadow-lg flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <div className="text-sm text-gray-500 font-medium uppercase tracking-wider">Quiz Completions</div>
              <div className="text-3xl font-bold text-gradient">
                {loading ? (
                  <div className="animate-pulse h-8 w-16 bg-gray-200 rounded"></div>
                ) : stats.completions}
              </div>
            </div>
          </div>
        </div>
        
        <div className="glassmorphism animate-fade-in animate-glow stagger-item">
          <div className="flex items-center p-6">
            <div className="mr-6 bg-gradient-to-br from-green-400 to-teal-600 p-4 rounded-xl shadow-lg flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
              </svg>
            </div>
            <div>
              <div className="text-sm text-gray-500 font-medium uppercase tracking-wider">Average Score</div>
              <div className="text-3xl font-bold text-gradient">
                {loading ? (
                  <div className="animate-pulse h-8 w-16 bg-gray-200 rounded"></div>
                ) : '82%'}
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        <div className="lg:col-span-2 glassmorphism p-8 animate-fade-in" style={{animationDelay: '0.3s'}}>
          <h3 className="text-xl font-bold mb-6 flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Quick Actions
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link 
              to="/quizzes" 
              className="group bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-xl transition-all hover:-translate-y-1 animate-fade-in stagger-item"
            >
              <div className="flex items-center">
                <div className="bg-blue-100 p-4 rounded-xl mr-4 group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-600 group-hover:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                  </svg>
                </div>
                <div>
                  <div className="font-bold text-lg">Browse Quizzes</div>
                  <div className="text-gray-600">Discover and take new quizzes</div>
                </div>
              </div>
            </Link>
            
            <Link 
              to="/create" 
              className="group bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-xl transition-all hover:-translate-y-1 animate-fade-in stagger-item"
            >
              <div className="flex items-center">
                <div className="bg-green-100 p-4 rounded-xl mr-4 group-hover:bg-green-600 group-hover:text-white transition-all">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-600 group-hover:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                </div>
                <div>
                  <div className="font-bold text-lg">Create Quiz</div>
                  <div className="text-gray-600">Build your custom quiz</div>
                </div>
              </div>
            </Link>
          </div>
        </div>
        
        <div className="glassmorphism p-8 animate-fade-in" style={{animationDelay: '0.4s'}}>
          <h3 className="text-xl font-bold mb-6 flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Recent Activity
          </h3>
          
          <div className="space-y-4">
            {loading ? (
              [...Array(3)].map((_, i) => (
                <div key={i} className="animate-pulse flex space-x-4 p-4">
                  <div className="rounded-full bg-gray-200 h-10 w-10"></div>
                  <div className="flex-1 space-y-2 py-1">
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-3 bg-gray-200 rounded w-5/6"></div>
                  </div>
                </div>
              ))
            ) : (
              recentActivity.map((activity, idx) => (
                <div key={idx} className="p-3 border-b border-gray-100 animate-fade-in stagger-item">
                  <div className="flex items-center">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-3 ${
                      activity.type === 'create' ? 'bg-blue-100 text-blue-600' : 'bg-green-100 text-green-600'
                    }`}>
                      {activity.type === 'create' ? (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                          <path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828z" />
                          <path fillRule="evenodd" d="M2 6a2 2 0 012-2h4a1 1 0 010 2H4v10h10v-4a1 1 0 112 0v4a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" clipRule="evenodd" />
                        </svg>
                      ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      )}
                    </div>
                    <div>
                      <div className="font-medium">
                        {activity.type === 'create' ? 'Created' : 'Completed'} "{activity.title}"
                      </div>
                      <div className="text-sm text-gray-500 flex items-center">
                        {activity.score && (
                          <span className="text-green-600 font-medium mr-2">Score: {activity.score}</span>
                        )}
                        <span>{activity.date}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
