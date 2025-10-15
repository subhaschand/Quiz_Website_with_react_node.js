import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import API from '../api'

export default function TakeQuiz(){
  const { id } = useParams()
  const [quiz, setQuiz] = useState(null)
  const [loading, setLoading] = useState(true)
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [score, setScore] = useState(0)
  const [animatingOut, setAnimatingOut] = useState(false)
  const [animatingIn, setAnimatingIn] = useState(false)

  useEffect(() => { 
    setLoading(true)
    API.get(`/quizzes/${id}`)
      .then(r => {
        setQuiz(r.data)
        setLoading(false)
      })
      .catch(err => {
        console.error(err)
        setLoading(false)
      })
  }, [id])

  function selectOption(qIdx, optIdx){ 
    setAnswers(a => ({...a, [qIdx]: optIdx})) 
  }

  function handleNavigation(newIndex) {
    setAnimatingOut(true)
    setTimeout(() => {
      setIndex(newIndex)
      setAnimatingOut(false)
      setAnimatingIn(true)
      setTimeout(() => setAnimatingIn(false), 300)
    }, 300)
  }

  function next(){ 
    const newIndex = Math.min(index + 1, (quiz?.questions?.length || 1) - 1)
    handleNavigation(newIndex)
  }
  
  function prev(){ 
    const newIndex = Math.max(index - 1, 0)
    handleNavigation(newIndex)
  }

  function submit(){
    // calculate score
    let s = 0
    quiz.questions.forEach((q, i) => { 
      if (answers[i] === q.correctIndex) s++ 
    })
    setScore(s)
    setAnimatingOut(true)
    setTimeout(() => {
      setSubmitted(true)
      setAnimatingOut(false)
    }, 300)
  }

  if (loading) {
    return (
      <div className="container py-24 flex justify-center items-center">
        <div className="flex flex-col items-center">
          <div className="mb-6 relative">
            <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
          </div>
          <p className="text-gray-600">Loading quiz...</p>
        </div>
      </div>
    )
  }

  if (!quiz) {
    return (
      <div className="container py-24 text-center animate-fade-in">
        <div className="text-5xl mb-4">🤔</div>
        <h2 className="text-2xl font-bold mb-2">Quiz Not Found</h2>
        <p className="text-gray-600 mb-6">We couldn't find the quiz you're looking for.</p>
        <a href="/quizzes" className="btn btn-primary">Browse Quizzes</a>
      </div>
    )
  }

  if (submitted) {
    const percentage = Math.round((score / quiz.questions.length) * 100)
    let message = "Good job!"
    
    if (percentage >= 90) message = "Excellent work! 🌟"
    else if (percentage >= 75) message = "Great job! 👏"
    else if (percentage >= 50) message = "Good effort! 👍"
    else message = "Keep practicing! 💪"
    
    return (
      <div className="container py-24 animate-fade-in">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-2">Quiz Results</h2>
            <p className="text-gray-600">{quiz.title}</p>
          </div>
          
          <div className="bg-white rounded-xl shadow-lg p-8 mb-10">
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="relative w-32 h-32">
                  <div className="w-full h-full rounded-full bg-gray-100"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-3xl font-bold">
                      {score}/{quiz.questions.length}
                    </div>
                  </div>
                  <svg className="absolute top-0 left-0" width="128" height="128" viewBox="0 0 128 128">
                    <circle 
                      cx="64" cy="64" r="60" 
                      fill="none" 
                      stroke="#e5e7eb" 
                      strokeWidth="8"
                    />
                    <circle 
                      cx="64" cy="64" r="60" 
                      fill="none" 
                      stroke={percentage >= 75 ? "#4ade80" : percentage >= 50 ? "#facc15" : "#f87171"}
                      strokeWidth="8"
                      strokeDasharray="377"
                      strokeDashoffset={377 - (377 * (percentage / 100))}
                      transform="rotate(-90 64 64)"
                    />
                  </svg>
                </div>
              </div>
              <p className="text-xl font-medium mb-2">{percentage}%</p>
              <p className="text-gray-600">{message}</p>
            </div>
          </div>
          
          <h3 className="text-xl font-bold mb-4">Question Review</h3>
          <div className="space-y-6">
            {quiz.questions.map((q, i) => (
              <div key={i} className="p-6 border rounded-lg bg-white shadow-sm stagger-item animate-fade-in">
                <p className="font-medium mb-4">{i+1}. {q.text}</p>
                <div className="space-y-2">
                  {q.options.map((opt, oi) => {
                    const user = answers[i]
                    const correct = q.correctIndex === oi
                    const chosen = user === oi
                    
                    let bgColor = ''
                    if (correct) bgColor = 'bg-green-50 border-green-200'
                    else if (chosen) bgColor = 'bg-red-50 border-red-200'
                    
                    return (
                      <div 
                        key={oi} 
                        className={`p-3 rounded-md border ${bgColor} flex items-start`}
                      >
                        <div className="mr-3 mt-0.5">
                          {correct && (
                            <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-green-600" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            </div>
                          )}
                          {chosen && !correct && (
                            <div className="w-5 h-5 rounded-full bg-red-100 flex items-center justify-center">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-red-600" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                              </svg>
                            </div>
                          )}
                          {!chosen && !correct && (
                            <div className="w-5 h-5 flex items-center justify-center">
                              <span className="text-gray-600 text-sm">{String.fromCharCode(65+oi)}</span>
                            </div>
                          )}
                        </div>
                        <span className={correct ? 'text-green-800' : chosen ? 'text-red-800' : ''}>{opt}</span>
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-8 text-center">
            <a href="/quizzes" className="btn btn-primary">Browse More Quizzes</a>
          </div>
        </div>
      </div>
    )
  }

  const q = quiz.questions[index]
  const progress = ((index + 1) / quiz.questions.length) * 100

  return (
    <div className="container py-24 animate-fade-in">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-2xl font-bold mb-1">{quiz.title}</h2>
        <p className="text-gray-600 mb-6">Question {index+1} of {quiz.questions.length}</p>
        
        <div className="w-full bg-gray-200 rounded-full h-2.5 mb-8">
          <div 
            className="h-2.5 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 transition-all duration-500" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        
        <div 
          className={`
            bg-white shadow-lg rounded-lg p-6 mb-6 transition-all duration-300
            ${animatingOut ? 'opacity-0 transform translate-x-10' : ''} 
            ${animatingIn ? 'opacity-0 transform -translate-x-10' : 'opacity-100 transform translate-x-0'}
          `}
        >
          <h3 className="text-xl font-medium mb-6">{q.text}</h3>
          
          <div className="space-y-3">
            {q.options.map((opt, oi) => (
              <label 
                key={oi} 
                className={`
                  flex items-center gap-3 p-4 border rounded-lg cursor-pointer transition-all duration-200
                  ${answers[index]===oi 
                    ? 'bg-blue-50 border-blue-300 shadow-sm' 
                    : 'hover:bg-gray-50 hover:border-gray-300'}
                `}
              >
                <div className={`
                  w-5 h-5 rounded-full border flex items-center justify-center transition-all duration-200
                  ${answers[index]===oi 
                    ? 'border-blue-500 bg-blue-500' 
                    : 'border-gray-300'}
                `}>
                  {answers[index]===oi && (
                    <div className="w-2 h-2 rounded-full bg-white"></div>
                  )}
                </div>
                <div className="flex-1">
                  <span>{opt}</span>
                </div>
                <input 
                  type="radio" 
                  className="sr-only" 
                  name={`q-${index}`} 
                  checked={answers[index]===oi} 
                  onChange={() => selectOption(index, oi)}
                />
              </label>
            ))}
          </div>
        </div>
        
        <div className="flex justify-between">
          <button 
            onClick={prev} 
            disabled={index === 0}
            className={`
              btn btn-secondary flex items-center
              ${index === 0 ? 'opacity-50 cursor-not-allowed' : ''}
            `}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            Previous
          </button>
          
          {index < quiz.questions.length-1 ? (
            <button 
              onClick={next} 
              className="btn btn-primary flex items-center"
              disabled={answers[index] === undefined}
            >
              Next
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
            </button>
          ) : (
            <button 
              onClick={submit} 
              className="btn btn-primary flex items-center bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
              disabled={Object.keys(answers).length < quiz.questions.length}
            >
              Submit Quiz
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </button>
          )}
        </div>
        
        <div className="mt-6 flex justify-center">
          <div className="flex space-x-1">
            {quiz.questions.map((_, i) => (
              <button
                key={i}
                onClick={() => handleNavigation(i)}
                className={`
                  w-2.5 h-2.5 rounded-full transition-all duration-300
                  ${i === index 
                    ? 'bg-blue-600 scale-125' 
                    : answers[i] !== undefined 
                      ? 'bg-blue-300' 
                      : 'bg-gray-300'
                  }
                `}
                aria-label={`Go to question ${i+1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
