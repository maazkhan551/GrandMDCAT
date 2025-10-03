import React,{useState}from 'react'
import Hersection from './Hersection';
import { Link } from 'react-router-dom';
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
     <>
        <nav className="relative px-4 py-4 flex justify-between items-center bg-[#FAF7F3] shadow">

      {/* Hamburger (mobile) */}
      <div className="lg:hidden">
        <button
          className="text-blue-600 p-3 focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {/* Icon changes depending on open/close */}
          {isOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Desktop Menu */}
      <ul className="hidden lg:flex lg:space-x-6 lg:items-center">
        <li><Link to="/" className="text-sm text-gray-600 hover:text-blue-600">Home</Link></li>
        <li><a href="#about" className="text-sm text-gray-600 hover:text-blue-600">Courses</a></li>
        <li><a href="#services" className="text-sm text-gray-600 hover:text-blue-600">Past Papers</a></li>
        <li><a href="#pricing" className="text-sm text-gray-600 hover:text-blue-600">Practice MCQs</a></li>
        <li><a href="#contact" className="text-sm text-gray-600 hover:text-blue-600">Contact</a></li>
      </ul>

      {/* Desktop Buttons */}
      <div className="hidden lg:flex space-x-4">
        <a href="#signin" className="text-sm text-gray-600 hover:text-blue-600">Sign In</a>
        <a href="#signup" className="px-4 py-2 text-sm font-semibold bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          Sign Up
        </a>
      </div>

      {/* Mobile Sidebar */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black opacity-50"
            onClick={() => setIsOpen(false)}
          ></div>

          {/* Sidebar */}
          <div className="relative bg-white w-64 h-full shadow-lg p-6">
            <button
              className="absolute top-4 right-4 text-gray-600"
              onClick={() => setIsOpen(false)}
            >
              ✕
            </button>

            <ul className="mt-8 space-y-4">
              <li><a href="#" className="block text-gray-700 hover:text-blue-600">Home</a></li>
              <li><a href="#courses" className="block text-gray-700 hover:text-blue-600">Courses</a></li>
              <li><a href="#past" className="block text-gray-700 hover:text-blue-600">Past papers</a></li>
              <li><a href="#practice" className="block text-gray-700 hover:text-blue-600">Practice MCQs</a></li>
              <li><a href="#contact" className="block text-gray-700 hover:text-blue-600">Contact</a></li>
            </ul>

            <div className="mt-6 flex space-x-3">
              <a href="#signin" className="px-3 py-2 text-sm text-gray-600 hover:text-blue-600">Sign In</a>
              <a href="#signup" className="px-4 py-2 text-sm font-semibold bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                Sign Up
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
   
     </>
  )
}

export default Navbar
