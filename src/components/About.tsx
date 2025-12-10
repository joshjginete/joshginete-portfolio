'use client'

export default function About() {
  return (
    <section id="about" className="py-20 px-6 lg:px-20 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-16 text-center">
          About <span className="text-red-500">Me</span>
        </h2>
        
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            <p className="text-gray-700 text-lg leading-relaxed">
              I&apos;m an experienced <span className="text-gray-900 font-semibold">Software Engineer</span> with 
              a passion for developing innovative programs that expedite efficiency and effectiveness of 
              organizational success.
            </p>
            <p className="text-gray-700 text-lg leading-relaxed">
              With over 6 years of professional experience, I specialize in full-stack development using 
              modern technologies like <span className="text-gray-900 font-semibold">React.JS</span>, 
              <span className="text-gray-900 font-semibold"> Python Django</span>, 
              <span className="text-gray-900 font-semibold"> Node.JS</span>, and cloud platforms.
            </p>
            <p className="text-gray-700 text-lg leading-relaxed">
              I&apos;ve worked with clients ranging from startups to established companies, helping them 
              build scalable web applications, migrate legacy systems, and implement modern development 
              practices using tools like JIRA Board and GitHub for version control.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Quick Facts</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <span className="text-red-500 mr-3 text-xl">▹</span>
                <div className="text-gray-700">
                  <strong className="text-gray-900 block mb-1">Email</strong>
                  <a href="mailto:joshuaginete.dev@gmail.com" className="hover:text-red-500 transition-colors">
                    joshuaginete.dev@gmail.com
                  </a>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-red-500 mr-3 text-xl">▹</span>
                <div className="text-gray-700">
                  <strong className="text-gray-900 block mb-1">Phone</strong>
                  <a href="tel:+639165705208" className="hover:text-red-500 transition-colors">
                    +63 916 570 5208
                  </a>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-red-500 mr-3 text-xl">▹</span>
                <div className="text-gray-700">
                  <strong className="text-gray-900 block mb-1">Experience</strong>
                  6+ years in software development
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-red-500 mr-3 text-xl">▹</span>
                <div className="text-gray-700">
                  <strong className="text-gray-900 block mb-1">Education</strong>
                  BS in Computer Science (2020)
                  <div className="text-sm text-gray-600 mt-1">University of Southeastern Philippines</div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
