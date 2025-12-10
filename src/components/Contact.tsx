'use client'

import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-6 lg:px-20 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 text-center">
          Let&apos;s <span className="text-red-500">Talk</span>
        </h2>

        <div className="text-center mb-12">
          <p className="text-gray-700 text-lg mb-6">
            I&apos;m always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-8 md:p-12 border border-gray-200 shadow-lg mb-12">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FaEnvelope className="text-red-500 text-xl" />
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm mb-1">Email</p>
                    <a href="mailto:joshuaginete.dev@gmail.com" className="text-gray-900 hover:text-red-500 transition-colors">
                      joshuaginete.dev@gmail.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FaEnvelope className="text-red-500 text-xl" />
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm mb-1">Phone</p>
                    <a href="tel:+639165705208" className="text-gray-900 hover:text-red-500 transition-colors">
                      +63 916 570 5208
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Follow Me</h3>
              <div className="flex gap-4">
                <a
                  href="https://github.com/joshjginete"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center text-red-500 hover:bg-red-500 hover:text-white transition-all duration-300 transform hover:scale-110"
                >
                  <FaGithub size={24} />
                </a>
                <a
                  href="https://www.linkedin.com/in/jamesjoshuaginete?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center text-red-500 hover:bg-red-500 hover:text-white transition-all duration-300 transform hover:scale-110"
                >
                  <FaLinkedin size={24} />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center">
          <a
            href="mailto:joshuaginete.dev@gmail.com"
            className="inline-flex items-center gap-3 px-8 py-4 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-red-500/50"
          >
            Send Me an Email
            <span className="text-xl">→</span>
          </a>
        </div>
      </div>

      <footer className="mt-20 pt-8 border-t border-gray-200">
        <div className="text-center text-gray-600">
          <p>&copy; {new Date().getFullYear()} James Joshua Ginete. All rights reserved.</p>
          <p className="text-sm mt-2">Built with Next.js, TypeScript & Tailwind CSS</p>
        </div>
      </footer>
    </section>
  )
}
