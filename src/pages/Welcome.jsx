import { useLocation, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import api from '../services/api'

export default function Welcome() {
  const location = useLocation()
  const params = new URLSearchParams(location.search)

  // Try (in order): query param ?name=, navigation state { fullName }, fallback
  const nameFromQuery = params.get('name')
  const nameFromState = location.state && location.state.fullName
  const fullName = nameFromQuery || nameFromState || 'User'
  
  const [loading, setLoading] = useState(true)
  const [hasFeedback, setHasFeedback] = useState(false)

  useEffect(() => {
    api.get('/feedback/my-feedback')
      .then(() => {
        setHasFeedback(true)
        setLoading(false)
      })
      .catch(err => {
        if (err.response?.status === 404) {
          setHasFeedback(false)
        }
        setLoading(false)
      })
  }, [])

  return (
    <div className="min-h-screen flex items-center justify-center bg-center bg-no-repeat bg-cover">
      {/* Full page layout */}
      <div className="w-full max-w-5xl mx-auto px-4">
        <div className="mx-auto bg-white rounded-3xl p-12 md:p-20 flex flex-col items-center text-center shadow-2xl">
          <div className="relative inline-flex mb-4">
            {/* Gradient avatar with initials */}
            <div 
              className="w-20 h-20 rounded-full flex items-center justify-center text-2xl font-bold text-white"
              style={{
                background: "linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)",
              }}
            >
              {fullName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
            </div>
            {/* Agent verification badge */}
            <div className="absolute -bottom-1 -right-1 bg-green-500 rounded-full p-2 ring-4 ring-white">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">Welcome, {fullName}!</h1>
          <p className="text-gray-700 text-base md:text-lg mb-8 max-w-2xl">
            {loading ? (
              "Loading..."
            ) : (
              hasFeedback 
                ? "Thank you for completing the survey!" 
                : "Thanks for joining — click below to start the survey."
            )}
          </p>

          <div className="flex items-center justify-center gap-4">
            {!loading && (hasFeedback ? (
              <Link
                to="/feedback"
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg shadow-lg transition"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                View my feedback
              </Link>
            ) : (
              <Link
                to="/survey"
                state={{ fullName }}
                className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg shadow-lg transition"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17v-6a2 2 0 012-2h6" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 7H5a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-4" />
                </svg>
                Take me to survey
              </Link>
            ))}

            <Link
              to="/login"
              className="text-sm text-gray-600 hover:text-gray-800 transition-colors"
            >
              Back to home
            </Link>
          </div>
          </div>
        </div>
      </div>
  )
}
