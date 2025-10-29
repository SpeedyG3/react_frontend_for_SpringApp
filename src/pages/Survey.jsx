import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useState } from 'react'
import api from '../services/api'

export default function Survey() {
  const navigate = useNavigate()
  const location = useLocation()
  const userName = location.state?.fullName || 'User'

  const [form, setForm] = useState({ "q1": '', "q2": '', "q3": '', "userComment": '' })

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    api.post('/feedback/submit', form)
      .then(() => {
        navigate('/feedback')
      })
      .catch(err => {
        console.error(err)
        alert('Failed to submit survey: ' + (err.response?.data || err.message))
      })
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-3xl mx-auto px-4">
        <div className="w-full bg-white rounded-3xl shadow-2xl p-8 md:p-12">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Feedback Survey</h1>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700">Would you recommend our product/service?</label>
              <select name="q1" value={form.q1} onChange={handleChange} className="mt-1 block w-full">
                <option value="">Select</option>
                <option>Yes</option>
                <option>No</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Would you use our product/service in the future?</label>
              <select name="q2" value={form.q2} onChange={handleChange} className="mt-1 block w-full">
                <option value="">Select</option>
                <option>Yes</option>
                <option>No</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">How would you rate our service?</label>
              <select name="q3" value={form.q3} onChange={handleChange} className="mt-1 block w-full">
                <option value="">Select</option>
                <option>Excellent</option>
                <option>Good</option>
                <option>Average</option>
                <option>Poor</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Comments</label>
              <textarea name="userComment" value={form.userComment} onChange={handleChange} rows={4} className="mt-1 block w-full p-2 border rounded" />
            </div>

            <div className="flex items-center justify-between pt-4">
              <Link to="/welcome" state={{ fullName: userName }} className="text-gray-600 hover:text-gray-800">Back to Welcome</Link>
              <button type="submit" className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded">Submit Survey</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
