import { useState } from 'react';
import { useNavigate } from 'react-router-dom'
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import api, { setAuthToken } from '../services/api'

const UserLogin = () => {
  const [formData, setFormData] = useState({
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
    // Call backend for login
    api.post('/auth/user/login', formData)
      .then(res => {
        const token = res.data?.token
        if (token) setAuthToken(token)
        // navigate to survey
        navigate('/survey', { state: { fullName: formData.email } })
      })
      .catch(err => {
        console.error(err)
        alert('Login failed: ' + (err.response?.data || err.message))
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
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                </svg>
              </div>
              <div>
                <h1 className="text-4xl font-bold text-gray-800">Welcome back</h1>
                <p className="text-gray-600 mt-1">Sign in to access your account</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="mt-10 space-y-6 max-w-xl">
              <div className="space-y-4">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  name="email"
                  label="Email Address"
                />
                <Input
                  type="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  name="password"
                  label="Password"
                />
                <div className="flex justify-end">
                  <a href="#" className="text-sm text-blue-600 hover:text-blue-800 transition-colors duration-200">
                    Forgot Password?
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Button text="Sign In" type="submit" className="px-8 py-3" />
                <a href="/register" className="text-gray-600 hover:text-blue-600 transition-colors text-sm">
                  New here? Create an account
                </a>
              </div>
            </form>
          </div>
        </div>

        {/* Right: Illustration / large visual */}
        <div className="hidden md:flex items-center justify-center">
          <div className="w-full h-[640px] rounded-3xl bg-gradient-to-br from-purple-200 to-blue-200 flex flex-col items-center justify-center shadow-xl p-8">
            <svg className="w-40 h-40 text-purple-700 mb-6" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 11c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4z"></path>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 20a6 6 0 0112 0"></path>
            </svg>
            <h3 className="text-2xl font-semibold text-purple-800 mb-2">Welcome back!</h3>
            <p className="text-center text-gray-700 max-w-xs">Sign in to continue to your personalized dashboard and surveys.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserLogin;