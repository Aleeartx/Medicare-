// components/Navbar.jsx
import { Link } from 'react-router-dom'
import { UserCircle2, Menu, X, Heart } from 'lucide-react'
import { useState } from 'react'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [user, setUser] = useState(null) // Will be replaced with actual auth

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo and Name */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-3">
              {/* Simple Heart Logo */}
              <div className="relative">
                <div className="h-10 w-10 bg-red-100 rounded-full flex items-center justify-center">
                  <Heart className="h-6 w-6 text-red-600 fill-current" />
                </div>
              </div>
              
              {/* Name */}
              <span className="text-2xl font-bold text-red-600">
                MediCare
              </span>
            </Link>
          </div>

          {/* Desktop Menu - Middle */}
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              to="/" 
              className="text-gray-700 hover:text-red-600 px-3 py-2 rounded-md text-sm font-medium transition duration-300"
            >
              Home
            </Link>
            
            <Link 
              to="/doctors" 
              className="text-gray-700 hover:text-red-600 px-3 py-2 rounded-md text-sm font-medium transition duration-300"
            >
              Find Doctor
            </Link>
            
            <Link 
              to="/about" 
              className="text-gray-700 hover:text-red-600 px-3 py-2 rounded-md text-sm font-medium transition duration-300"
            >
              About
            </Link>
            
            {/* Simple Contact Link */}
            <Link 
              to="/contact" 
              className="text-gray-700 hover:text-red-600 px-3 py-2 rounded-md text-sm font-medium transition duration-300"
            >
              Contact
            </Link>
          </div>

          {/* Desktop Menu - Right */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <Link to="/dashboard" className="flex items-center text-gray-700 hover:text-red-600 px-4 py-2 rounded-lg">
                <UserCircle2 className="h-5 w-5 mr-2" />
                <span>Dashboard</span>
              </Link>
            ) : (
              <>
                <Link to="/login" className="text-gray-700 hover:text-red-600 px-4 py-2 rounded-md text-sm font-medium transition duration-300">
                  Sign In
                </Link>
                <Link to="/signup" className="bg-red-600 text-white px-6 py-2 rounded-md text-sm font-medium hover:bg-red-700 transition duration-300 shadow-sm hover:shadow">
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)} 
              className="text-gray-700 p-2 hover:bg-gray-100 rounded-lg"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link 
              to="/" 
              onClick={() => setIsMenuOpen(false)}
              className="block text-gray-700 hover:text-red-600 hover:bg-red-50 px-4 py-3 rounded-lg text-base font-medium"
            >
              Home
            </Link>
            
            <Link 
              to="/doctors" 
              onClick={() => setIsMenuOpen(false)}
              className="block text-gray-700 hover:text-red-600 hover:bg-red-50 px-4 py-3 rounded-lg text-base font-medium"
            >
              Find Doctor
            </Link>
            
            <Link 
              to="/about" 
              onClick={() => setIsMenuOpen(false)}
              className="block text-gray-700 hover:text-red-600 hover:bg-red-50 px-4 py-3 rounded-lg text-base font-medium"
            >
              About
            </Link>
            
            <Link 
              to="/contact" 
              onClick={() => setIsMenuOpen(false)}
              className="block text-gray-700 hover:text-red-600 hover:bg-red-50 px-4 py-3 rounded-lg text-base font-medium"
            >
              Contact
            </Link>
            
            <div className="pt-4 border-t">
              {user ? (
                <Link 
                  to="/dashboard" 
                  onClick={() => setIsMenuOpen(false)}
                  className="block text-gray-700 hover:text-red-600 hover:bg-red-50 px-4 py-3 rounded-lg text-base font-medium"
                >
                  Dashboard
                </Link>
              ) : (
                <>
                  <Link 
                    to="/login" 
                    onClick={() => setIsMenuOpen(false)}
                    className="block text-gray-700 hover:text-red-600 hover:bg-red-50 px-4 py-3 rounded-lg text-base font-medium mb-2"
                  >
                    Sign In
                  </Link>
                  <Link 
                    to="/signup" 
                    onClick={() => setIsMenuOpen(false)}
                    className="block bg-red-600 text-white px-4 py-3 rounded-lg text-base font-medium text-center"
                  >
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar