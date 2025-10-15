import React, { useState, useEffect } from 'react'
import API from '../api'
import { useNavigate } from 'react-router-dom'

const emptyQuestion = () => ({ text: '', options: ['', '', '', ''], correctIndex: 0 })

export default function CreateQuiz(){
  const token = localStorage.getItem('token')
  const nav = useNavigate()
  
  useEffect(() => {
    if (!token) {
      nav('/login')
    }
  }, [token, nav])

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [questions, setQuestions] = useState([emptyQuestion()])
  const [err, setErr] = useState(null)
  const [loading, setLoading] = useState(false)
  const [activeQuestionIndex, setActiveQuestionIndex] = useState(0)
  
  // Sample data for UI mockup - in a real app, this would come from API
  const recentActivity = [
    { type: 'create', title: 'JavaScript Fundamentals', date: '2 days ago' },
    { type: 'complete', title: 'Python Basics', score: '85%', date: '3 days ago' },
    { type: 'create', title: 'React Hooks', date: '1 week ago' }
  ]

  function updateQuestion(idx, field, value){
    const q = [...questions]
    if (field === 'text') q[idx].text = value
    else if (field.startsWith('option')){
      const optIdx = Number(field.split('-')[1])
      q[idx].options[optIdx] = value
    } else if (field === 'correct') q[idx].correctIndex = Number(value)
    setQuestions(q)
  }

  function addQuestion(){ 
    const newQuestions = [...questions, emptyQuestion()]
    setQuestions(newQuestions)
    setActiveQuestionIndex(newQuestions.length - 1)
  }
  
  function removeQuestion(idx) {
    if (questions.length === 1) return // Don't remove the last question
    
    const newQuestions = questions.filter((_, i) => i !== idx)
    setQuestions(newQuestions)
    
    // Update active question index if needed
    if (activeQuestionIndex >= newQuestions.length) {
      setActiveQuestionIndex(newQuestions.length - 1)
    } else if (activeQuestionIndex === idx) {
      setActiveQuestionIndex(Math.max(0, idx - 1))
    }
  }

  async function submit(e){
    e.preventDefault()
    
    // Validate form
    if (!title.trim()) {
      setErr('Please enter a quiz title')
      return
    }
    
    if (!description.trim()) {
      setErr('Please enter a quiz description')
      return
    }
    
    for (let i = 0; i < questions.length; i++) {
      if (!questions[i].text.trim()) {
        setErr(`Question ${i+1} is empty`)
        setActiveQuestionIndex(i)
        return
      }
      
      for (let j = 0; j < questions[i].options.length; j++) {
        if (!questions[i].options[j].trim()) {
          setErr(`Option ${j+1} in question ${i+1} is empty`)
          setActiveQuestionIndex(i)
          return
        }
      }
    }
    
    setLoading(true)
    setErr(null)
    
    try{
      await API.post('/quizzes', { 
        title, 
        description, 
        questions, 
        public: true 
      })
      nav('/quizzes')
    } catch(e) { 
      setErr(e.response?.data?.message || 'Error creating quiz') 
      setLoading(false)
    }
  }

  return (
    <div className="container py-12 animate-fade-in">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8">
        <div>
          <h2 className="text-4xl font-bold mb-2 text-gradient">Create a New Quiz</h2>
          <p className="text-gray-600">Design your quiz and craft engaging questions</p>
        </div>
        <div className="mt-4 md:mt-0">
          <button 
            onClick={() => nav('/quizzes')} 
            className="btn btn-secondary flex items-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
            </svg>
            Back to Quizzes
          </button>
        </div>
      </div>
      
      <div className="glassmorphism p-8">
        <form onSubmit={submit} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4 animate-fade-in stagger-item">
              <div>
                <label className="block text-gradient font-semibold mb-2">Quiz Title</label>
                <input 
                  className="w-full p-3 border border-gray-200 rounded-xl bg-white/80 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all shadow-sm" 
                  placeholder="Enter a descriptive title" 
                  value={title} 
                  onChange={e => setTitle(e.target.value)} 
                />
              </div>
            </div>
            
            <div className="space-y-4 animate-fade-in stagger-item">
              <div>
                <label className="block text-gradient font-semibold mb-2">Description</label>
                <textarea 
                  className="w-full p-4 border border-gray-200 rounded-xl bg-white/80 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all shadow-sm min-h-[120px]" 
                  placeholder="Explain what this quiz is about" 
                  value={description} 
                  onChange={e => setDescription(e.target.value)}
                />
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-200 pt-8 mt-4">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8">
              <h3 className="text-2xl font-bold text-gradient flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Questions
              </h3>
              <div className="flex flex-wrap gap-2 mt-4 md:mt-0 animate-fade-in stagger-item">
                {questions.map((_, i) => (
                  <button 
                    key={i}
                    type="button"
                    onClick={() => setActiveQuestionIndex(i)}
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all shadow-sm ${
                      i === activeQuestionIndex
                        ? 'bg-gradient-to-br from-primary to-secondary text-white'
                        : 'bg-white text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {i+1}
                  </button>
                ))}
                {questions.length < 10 && (
                  <button 
                    type="button" 
                    onClick={addQuestion}
                    className="w-10 h-10 rounded-full flex items-center justify-center bg-white text-primary hover:bg-primary hover:text-white transition-all shadow-sm"
                    title="Add new question"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                  </button>
                )}
              </div>
            </div>
            
            {questions.map((q, i) => (
              <div 
                key={i} 
                className={`animate-fade-in ${i === activeQuestionIndex ? 'block' : 'hidden'}`}
              >
                <div className="glassmorphism p-6 mb-6 relative">
                  <div className="absolute top-6 right-6 z-10">
                    {questions.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeQuestion(i)}
                        className="bg-white/80 p-2 rounded-full text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all"
                        title="Remove question"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                      </button>
                    )}
                  </div>
                  
                  <div className="mb-6 animate-fade-in stagger-item">
                    <div className="flex items-center mb-2">
                      <div className="bg-gradient-to-br from-primary to-secondary text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-3">
                        {i+1}
                      </div>
                      <label className="block text-gradient font-bold">Question</label>
                    </div>
                    <input 
                      className="w-full p-4 border border-gray-200 rounded-xl bg-white/80 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all shadow-sm" 
                      placeholder="Enter your question" 
                      value={q.text} 
                      onChange={e => updateQuestion(i, 'text', e.target.value)} 
                    />
                  </div>
                  
                  <div className="space-y-4 animate-fade-in stagger-item">
                    <label className="block text-gradient font-bold flex items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Answer Options
                    </label>
                    {q.options.map((opt, oi) => (
                      <div key={oi} className="flex items-center gap-3 animate-fade-in stagger-item">
                        <div className={`h-6 w-6 rounded-full flex items-center justify-center cursor-pointer transition-all ${
                          q.correctIndex === oi 
                            ? 'bg-gradient-to-br from-primary to-secondary text-white shadow-md' 
                            : 'bg-white border border-gray-300'
                        }`} onClick={() => updateQuestion(i, 'correct', oi)}>
                          {q.correctIndex === oi && (
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          )}
                        </div>
                        <input 
                          className="flex-1 p-4 border border-gray-200 rounded-xl bg-white/80 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all shadow-sm" 
                          placeholder={`Option ${oi+1}`} 
                          value={opt} 
                          onChange={e => updateQuestion(i, `option-${oi}`, e.target.value)} 
                        />
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-6 flex items-center">
                    <div className="bg-blue-50 border-l-4 border-blue-500 p-4 flex items-start">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <p className="text-sm text-blue-700">
                        Click the circle next to an option to mark it as the correct answer
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row justify-between gap-4 mt-6">
                  <button
                    type="button"
                    onClick={() => setActiveQuestionIndex(Math.max(0, i-1))}
                    disabled={i === 0}
                    className={`btn btn-secondary flex items-center justify-center gap-2 ${i === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Previous Question
                  </button>
                  
                  {i < questions.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => setActiveQuestionIndex(i+1)}
                      className="btn btn-primary flex items-center justify-center gap-2"
                    >
                      Next Question
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                      </svg>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={addQuestion}
                      className="btn btn-primary flex items-center justify-center gap-2"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                      Add Another Question
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
          
          {err && (
            <div className="glassmorphism border-l-4 border-red-500 p-6 text-red-700 animate-fade-in">
              <div className="flex items-start">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-600 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-red-800 font-medium">{err}</p>
              </div>
            </div>
          )}
          
          <div className="flex justify-end pt-6 border-t border-gray-200 mt-6">
            <div className="flex gap-4">
              <button 
                type="button"
                onClick={() => nav('/quizzes')}
                className="btn btn-secondary"
              >
                Cancel
              </button>
              <button 
                type="submit"
                className={`btn btn-primary relative shadow-lg ${loading ? 'opacity-70' : ''} hover:shadow-xl hover:scale-105 transition-all duration-300`}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="opacity-0">Save Quiz</span>
                    <span className="absolute inset-0 flex items-center justify-center">
                      <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                    </span>
                  </>
                ) : (
                  <div className="flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Save Quiz
                  </div>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
