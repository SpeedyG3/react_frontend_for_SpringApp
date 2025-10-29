import { useState } from 'react';
import { useNavigate } from 'react-router-dom'
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import api, { setAuthToken } from '../services/api'

const AdminLogin = () => {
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
    api.post('/auth/admin/login', formData)
      .then(res => {
        const token = res.data?.token
        if (token) setAuthToken(token)
        navigate('/admin/dashboard')
      })
      .catch(err => {
        console.error(err)
        alert('Admin login failed: ' + (err.response?.data || err.message))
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
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h1 className="text-4xl font-bold text-gray-800">Admin Portal</h1>
                <p className="text-gray-600 mt-1">Sign in with your admin credentials</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="mt-10 space-y-6 max-w-xl">
              <div className="space-y-4">
                <Input
                  type="email"
                  placeholder="Enter your admin email"
                  value={formData.email}
                  onChange={handleChange}
                  name="email"
                  label="Admin Email"
                />
                <Input
                  type="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  name="password"
                  label="Password"
                />
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <input
                      id="remember-me"
                      type="checkbox"
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700">
                      Remember me
                    </label>
                  </div>
                  <a href="#" className="text-sm text-blue-600 hover:text-blue-800 transition-colors duration-200">
                    Forgot Password?
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Button text="Sign In as Admin" type="submit" className="px-8 py-3" />
              </div>
            </form>
          </div>
        </div>

        {/* Right: Illustration / large visual */}
        <div className="hidden md:flex items-center justify-center">
          <div className="w-full h-[640px] rounded-3xl bg-gradient-to-br from-indigo-200 to-sky-200 flex flex-col items-center justify-center shadow-xl p-8">
            <svg className="w-40 h-40 text-indigo-700 mb-6" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 10h4l3 8 4-16 3 8h4" />
            </svg>
            <h3 className="text-2xl font-semibold text-indigo-800 mb-2">Admin access</h3>
            <p className="text-center text-gray-700 max-w-xs">Manage surveys, view responses, and control settings from the admin panel.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;