import React, { useEffect, useState, useRef } from 'react'
import { Link } from 'react-router-dom'

const prompts = [
  'Create engaging quizzes quickly',
  'Share them with your audience',
  'Track results and analytics',
  'Boost learning outcomes',
  'Make education interactive'
]

export default function Landing() {
  const [i, setI] = useState(0)
  const [animating, setAnimating] = useState(false)
  const [typedText, setTypedText] = useState('')
  const currentTextRef = useRef('')
  
  useEffect(() => {
    const t = setInterval(() => {
      setAnimating(true)
      setTimeout(() => {
        setI(v => (v + 1) % prompts.length)
        setAnimating(false)
        setTypedText('')
        currentTextRef.current = ''
      }, 300)
    }, 5000)
    return () => clearInterval(t)
  }, [])
  
  useEffect(() => {
    if (animating) return
    
    const targetText = prompts[i]
    currentTextRef.current = ''
    
    const typeInterval = setInterval(() => {
      if (currentTextRef.current.length < targetText.length) {
        currentTextRef.current += targetText[currentTextRef.current.length]
        setTypedText(currentTextRef.current)
      } else {
        clearInterval(typeInterval)
      }
    }, 40)
    
    return () => clearInterval(typeInterval)
  }, [i, animating])

  return (
    <div className="container py-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="animate-fade-in">
          <div className="mb-3 inline-block">
            <span className="text-sm uppercase tracking-wider font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
              Quiz Platform
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Create & Share <br/>
            <span className="text-gradient">Interactive Quizzes</span>
          </h1>
          
          <div className="divider"></div>
          
          <p className="mb-10 text-lg text-gray-700">
            Build engaging quizzes, share with your audience, and track results — all in one place. 
            Perfect for educators, trainers, and content creators.
          </p>
          
          <div className="mb-12 transform transition-all">
            <div className="glassmorphism p-6 animate-glow relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1" style={{backgroundImage: 'var(--primary-gradient)'}}></div>
              <div className={`transition-all duration-300 ${animating ? 'opacity-0 transform -translate-y-2' : 'opacity-100'}`}>
                <div className="flex items-center mb-3">
                  <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 mr-3 animate-pulse-slow">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z" />
                      <path d="M15 7v2a4 4 0 01-4 4H9.828l-1.766 1.767c.28.149.599.233.938.233h2l3 3v-3h2a2 2 0 002-2V9a2 2 0 00-2-2h-1z" />
                    </svg>
                  </div>
                  <span className="text-indigo-600 font-semibold text-lg">QuizPro AI:</span>
                </div>
                <p className="text-gray-800 pl-12 text-lg min-h-[32px]">{typedText}<span className="animate-pulse">|</span></p>
              </div>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-6">
            <Link to="/register" className="btn btn-primary py-3 px-8 text-lg animate-pulse-slow">
              Get Started
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2 inline-block" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </Link>
            <Link to="/quizzes" className="btn btn-secondary py-3 px-8 text-lg">
              Browse Quizzes
            </Link>
          </div>
        </div>
        
        <div className="animate-fade-in" style={{animationDelay: '0.4s'}}>
          <div className="relative card-3d">
            <div className="absolute h-80 w-full rounded-xl animate-float" 
                 style={{
                   backgroundImage: 'var(--primary-gradient)',
                   transform: 'rotate(3deg) translateZ(10px)',
                   boxShadow: '0 20px 40px rgba(79, 70, 229, 0.4)'
                 }}>
            </div>
            <div className="absolute top-6 left-6 right-6 bottom-6 bg-white rounded-xl shadow-xl p-6 animate-float" 
                 style={{
                   animationDelay: '0.2s', 
                   transform: 'rotate(-1deg) translateZ(20px)',
                   boxShadow: '0 15px 35px rgba(0, 0, 0, 0.1)'
                 }}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-gray-800">Sample Quiz</h3>
                <div className="flex space-x-1">
                  {[1, 2, 3].map(dot => (
                    <div key={dot} className={`w-2 h-2 rounded-full ${dot === 1 ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
                  ))}
                </div>
              </div>
              <div className="space-y-4">
                {[1, 2, 3].map((q, idx) => (
                  <div key={q} className="p-4 bg-gray-50 rounded-lg border border-gray-100 animate-fade-in stagger-item">
                    <p className="font-medium text-gray-700 flex items-center">
                      <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 inline-flex items-center justify-center text-sm mr-2">{q}</span>
                      Sample Question {q}
                    </p>
                    <div className="mt-3 space-y-2">
                      {[1, 2, 3, 4].map(o => (
                        <div 
                          key={o} 
                          className={`p-3 rounded-lg flex items-center cursor-pointer transition-all ${
                            o === 2 && q === 2 
                              ? 'bg-blue-50 border-blue-300 border' 
                              : 'bg-white border border-gray-200 hover:border-blue-200 hover:bg-blue-50'
                          }`}
                        >
                          <div className={`w-4 h-4 rounded-full border mr-3 flex-shrink-0 ${
                            o === 2 && q === 2 
                              ? 'border-blue-500 bg-blue-500' 
                              : 'border-gray-300'
                          }`}>
                            {o === 2 && q === 2 && (
                              <div className="w-2 h-2 bg-white rounded-full m-auto"></div>
                            )}
                          </div>
                          <span>Option {o}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="relative py-32 mt-24">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 to-blue-100 -skew-y-3 z-0"></div>
        <div className="relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">Why Choose QuizPro?</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-16">Our platform is designed to make quiz creation and management simple while providing powerful features</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                icon: (
                  <svg className="w-12 h-12 mx-auto mb-4 text-indigo-600" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z"></path>
                  </svg>
                ),
                title: 'Advanced Analytics',
                desc: 'Gain deep insights into quiz performance with detailed analytics and reporting tools'
              },
              {
                icon: (
                  <svg className="w-12 h-12 mx-auto mb-4 text-indigo-600" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" d="M6.672 1.911a1 1 0 10-1.932.518l.259.966a1 1 0 001.932-.518l-.26-.966zM2.429 4.74a1 1 0 10-.517 1.932l.966.259a1 1 0 00.517-1.932l-.966-.26zm8.814-.569a1 1 0 00-1.415-1.414l-.707.707a1 1 0 101.415 1.415l.707-.708zm-7.071 7.072l.707-.707A1 1 0 003.465 9.12l-.708.707a1 1 0 001.415 1.415zm3.2-5.171a1 1 0 00-1.3 1.3l4 10a1 1 0 001.823.075l1.38-2.759 3.018 3.02a1 1 0 001.414-1.415l-3.019-3.02 2.76-1.379a1 1 0 00-.076-1.822l-10-4z" clipRule="evenodd"></path>
                  </svg>
                ),
                title: 'Easy to Use',
                desc: 'Create professional quizzes in minutes with our intuitive interface and templates'
              },
              {
                icon: (
                  <svg className="w-12 h-12 mx-auto mb-4 text-indigo-600" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM14 11a1 1 0 011 1v1h1a1 1 0 110 2h-1v1a1 1 0 11-2 0v-1h-1a1 1 0 110-2h1v-1a1 1 0 011-1z"></path>
                  </svg>
                ),
                title: 'Fully Responsive',
                desc: 'Create and take quizzes on any device with our fully responsive design'
              }
            ].map((f, idx) => (
              <div key={idx} className="glassmorphism p-8 animate-fade-in stagger-item hover:shadow-xl transition-all">
                <div className="animate-float" style={{animationDelay: `${idx * 0.2}s`}}>{f.icon}</div>
                <h3 className="text-xl font-bold mb-3">{f.title}</h3>
                <p className="text-gray-600">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <div className="py-24 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 inline-block">
          Ready to create your first <span className="text-gradient">quiz?</span>
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-10">
          Join thousands of educators and content creators who are using QuizPro
          to engage their audience and improve learning outcomes.
        </p>
        <Link to="/register" className="btn btn-primary py-3 px-10 text-lg inline-flex items-center">
          Get Started For Free
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </Link>
      </div>
    </div>
  )
}
