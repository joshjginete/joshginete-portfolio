'use client'

import Image from 'next/image'
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 lg:px-20 py-20 bg-white">
      <div className="max-w-7xl w-full grid lg:grid-cols-2 gap-12 items-center">
        {/* Left side - Text content */}
        <div className="space-y-8">
          <div className="space-y-4">
            <p className="text-gray-600 text-lg">👋 Hi there, I&apos;m Joshua</p>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              <span className="text-gray-900">I build </span>
              <span className="text-red-500">wonderful</span>
              <br />
              <span className="text-gray-900">products</span>
            </h1>
          </div>
          
          <p className="text-gray-600 text-lg md:text-xl max-w-xl leading-relaxed">
            I help businesses in building beautiful websites, mobile apps, and helping their brand to grow through a wonderful experience.
          </p>

          <div className="flex gap-6 items-center">
            <a
              href="https://github.com/joshjginete"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-red-500 transition-colors duration-300"
            >
              <FaGithub size={24} />
            </a>
            <a
              href="https://www.linkedin.com/in/jamesjoshuaginete?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-red-500 transition-colors duration-300"
            >
              <FaLinkedin size={24} />
            </a>
            <a
              href="mailto:joshuaginete.dev@gmail.com"
              className="text-gray-600 hover:text-red-500 transition-colors duration-300"
            >
              <FaEnvelope size={24} />
            </a>
          </div>

          <div>
            <a
              href="#projects"
              className="inline-flex items-center gap-3 px-8 py-4 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-red-500/50"
            >
              See My Works
              <span className="text-xl">→</span>
            </a>
          </div>
        </div>

        {/* Right side - Profile image */}
        <div className="flex justify-center lg:justify-end">
          <div className="relative">
            <div className="w-80 h-96 md:w-96 md:h-[500px] rounded-3xl border-4 border-gray-200 overflow-hidden shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-300 bg-white">
              <Image 
                src="/profile.jpg" 
                alt="James Joshua Ginete"
                width={384}
                height={500}
                className="w-full h-full object-cover"
                priority
              />
            </div>
            {/* Decorative emoji */}
            <div className="absolute -bottom-6 -right-6 text-6xl transform rotate-12">
              ✍️
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
