import React, { useEffect, useState } from 'react'
import API from '../api'
import { Link } from 'react-router-dom'

function QuizCard({quiz, index}){
  return (
    <div className={`quiz-card stagger-item animate-fade-in`} style={{animationDelay: `${index * 0.1}s`}}>
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-xl font-semibold text-gray-800">{quiz.title}</h3>
        <div className="px-2 py-1 bg-blue-100 rounded-full text-xs font-medium text-blue-800">
          {quiz.questions?.length || 0} Questions
        </div>
      </div>
      
      <p className="text-gray-600 mb-4">{quiz.description}</p>
      
      <div className="flex items-center justify-between">
        <Link 
          to={`/quizzes/${quiz._id}`} 
          className="btn btn-primary text-sm flex items-center"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
          </svg>
          Take Quiz
        </Link>
        
        <div className="text-xs text-gray-500">
          {new Date(quiz.createdAt || Date.now()).toLocaleDateString()}
        </div>
      </div>
    </div>
  )
}

export default function Quizzes(){
  const [quizzes, setQuizzes] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    setLoading(true)
    API.get('/quizzes')
      .then(r => {
        setQuizzes(r.data)
        setLoading(false)
      })
      .catch(err => {
        console.error(err)
        setLoading(false)
      })
  }, [])
  
  // Filter quizzes based on search term
  const filteredQuizzes = quizzes.filter(quiz => 
    quiz.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    quiz.description?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="container py-24">
      <div className="mb-12 text-center animate-fade-in">
        <h2 className="text-3xl font-bold mb-4">Explore Quizzes</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Browse through our collection of interactive quizzes created by users. 
          Find a quiz on your favorite topic and test your knowledge!
        </p>
      </div>
      
      <div className="mb-8 animate-fade-in" style={{animationDelay: '0.2s'}}>
        <div className="relative max-w-md mx-auto">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
            </svg>
          </div>
          <input
            type="text"
            placeholder="Search quizzes..."
            className="pl-10 pr-4 py-3 w-full rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>
      
      {loading ? (
        <div className="flex justify-center py-12">
          <div className="animate-pulse flex space-x-4">
            <div className="h-12 w-12 rounded-full bg-blue-400"></div>
            <div className="space-y-4 flex-1">
              <div className="h-4 bg-blue-400 rounded w-3/4"></div>
              <div className="h-4 bg-blue-400 rounded"></div>
              <div className="h-4 bg-blue-400 rounded w-5/6"></div>
            </div>
          </div>
        </div>
      ) : (
        <>
          <div className="mb-4 animate-fade-in" style={{animationDelay: '0.3s'}}>
            <p className="text-gray-600">
              {filteredQuizzes.length} {filteredQuizzes.length === 1 ? 'quiz' : 'quizzes'} found
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredQuizzes.length > 0 ? (
              filteredQuizzes.map((q, index) => <QuizCard key={q._id} quiz={q} index={index} />)
            ) : (
              <div className="col-span-2 py-12 text-center">
                <div className="text-3xl mb-4">🔍</div>
                <h3 className="text-xl font-medium mb-2">No quizzes found</h3>
                <p className="text-gray-600">
                  Try changing your search or check back later for new quizzes.
                </p>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  )
}
