'use client'

import { useState, useEffect } from 'react'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200' 
          : 'bg-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-20 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="text-2xl font-bold">
            <span className="text-gray-900">JG</span>
            <span className="text-red-500">.</span>
          </a>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <a 
              href="#about" 
              className="text-gray-700 hover:text-red-500 transition-colors duration-300 font-medium"
            >
              About
            </a>
            <a 
              href="#skills" 
              className="text-gray-700 hover:text-red-500 transition-colors duration-300 font-medium"
            >
              Skills
            </a>
            <a 
              href="#experience" 
              className="text-gray-700 hover:text-red-500 transition-colors duration-300 font-medium"
            >
              Experience
            </a>
            <a 
              href="#projects" 
              className="text-gray-700 hover:text-red-500 transition-colors duration-300 font-medium"
            >
              Works
            </a>
            <a 
              href="#contact" 
              className="px-6 py-2 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition-all duration-300 transform hover:scale-105"
            >
              Let&apos;s Talk
            </a>
          </div>

          {/* Mobile menu button */}
          <button className="md:hidden text-gray-900">
            <svg 
              className="w-6 h-6" 
              fill="none" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth="2" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>
        </div>
      </div>
    </nav>
  )
}
