// pages/Login.jsx
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Lock, User, Stethoscope, Shield } from 'lucide-react'

const Login = () => {
  const navigate = useNavigate()
  const [loginType, setLoginType] = useState('patient')
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle login logic
    if (loginType === 'patient') {
      navigate('/dashboard')
    } else if (loginType === 'doctor') {
      navigate('/doctor-dashboard')
    } else {
      navigate('/admin-dashboard')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <div className="flex justify-center">
            <div className="h-12 w-12 bg-red-600 rounded-full flex items-center justify-center">
              <span className="text-white text-2xl">+</span>
            </div>
          </div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Sign in to MediCare
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Access your healthcare portal
          </p>
        </div>

        {/* Login Type Selector */}
        <div className="flex rounded-lg overflow-hidden border border-gray-300">
          <button
            onClick={() => setLoginType('patient')}
            className={`flex-1 py-3 text-sm font-medium ${loginType === 'patient' ? 'bg-red-600 text-white' : 'bg-white text-gray-700'}`}
          >
            <User className="inline h-4 w-4 mr-2" />
            Patient
          </button>
          <button
            onClick={() => setLoginType('doctor')}
            className={`flex-1 py-3 text-sm font-medium ${loginType === 'doctor' ? 'bg-red-600 text-white' : 'bg-white text-gray-700'}`}
          >
            <Stethoscope className="inline h-4 w-4 mr-2" />
            Doctor
          </button>
          <button
            onClick={() => setLoginType('admin')}
            className={`flex-1 py-3 text-sm font-medium ${loginType === 'admin' ? 'bg-red-600 text-white' : 'bg-white text-gray-700'}`}
          >
            <Shield className="inline h-4 w-4 mr-2" />
            Admin
          </button>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="rounded-md shadow-sm space-y-4">
            <div>
              <label htmlFor="email" className="sr-only">Email address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="appearance-none relative block w-full pl-10 px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  placeholder="Email address"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>
            <div>
              <label htmlFor="password" className="sr-only">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  className="appearance-none relative block w-full pl-10 px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  placeholder="Password"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
              />
              <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900">
                Remember me
              </label>
            </div>

            <div className="text-sm">
              <a href="#" className="font-medium text-red-600 hover:text-red-500">
                Forgot your password?
              </a>
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition duration-300"
            >
              Sign in
            </button>
          </div>
          
          <div className="text-center">
            <p className="text-sm text-gray-600">
              Don't have an account?{' '}
              <Link to="/signup" className="font-medium text-red-600 hover:text-red-500">
                Sign up now
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Login