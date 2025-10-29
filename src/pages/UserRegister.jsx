import { useState } from 'react';
import { useNavigate } from 'react-router-dom'
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import api, { setAuthToken } from '../services/api'

const UserRegister = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });

  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Call backend register
    api.post('/auth/user/register', formData)
      .then(res => {
        const token = res.data?.token
        if (token) setAuthToken(token)
        navigate('/welcome', { state: { fullName: formData.name || 'User', survey: '/survey' } })
      })
      .catch(err => {
        console.error(err)
        alert('Registration failed: ' + (err.response?.data || err.message))
      })
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center min-h-screen px-6">
        {/* Left: Form */}
        <div className="py-12">
          <div className="max-w-2xl mx-auto">
            <div className="flex items-center gap-4">
              <div className="inline-flex items-center justify-center p-4 rounded-full bg-blue-100">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                </svg>
              </div>
              <div>
                <h1 className="text-4xl font-bold text-gray-800">Create your account</h1>
                <p className="text-gray-600 mt-1">Quickly sign up and get access to the survey.</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="mt-10 space-y-6 max-w-xl">
              <div className="space-y-4">
                <Input
                  type="text"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  name="name"
                  label="Full Name"
                />
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  name="email"
                  label="Email"
                />
                <Input
                  type="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  name="password"
                  label="Password"
                />
              </div>

              <div className="flex items-center gap-4">
                <Button text="Create Account" type="submit" className="px-8 py-3" />
                <a href="/login" className="text-gray-600 hover:text-blue-600 transition-colors text-sm">
                  Already have an account? Login
                </a>
              </div>
            </form>
          </div>
        </div>

        {/* Right: Illustration / large visual */}
        <div className="hidden md:flex items-center justify-center">
          <div className="w-full h-[640px] rounded-3xl bg-gradient-to-br from-purple-200 to-blue-200 flex flex-col items-center justify-center shadow-xl p-8">
            <svg className="w-40 h-40 text-purple-700 mb-6" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 20h9" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16.5 3.5l4 4L9 19l-4 1 1-4L16.5 3.5z" />
            </svg>
            <h3 className="text-2xl font-semibold text-purple-800 mb-2">Ready to tell us more?</h3>
            <p className="text-center text-gray-700 max-w-xs">Complete your profile and access personalized surveys and content tailored to you.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserRegister;