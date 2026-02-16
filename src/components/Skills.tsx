'use client'

import { FaReact, FaNodeJs, FaPython, FaGitAlt, FaHtml5, FaCss3Alt, FaJs, FaAws, FaCode, FaTasks, FaMagic, FaMobileAlt } from 'react-icons/fa'
import { SiDjango, SiPostgresql, SiMongodb, SiMysql, SiGraphql, SiFlask, SiNestjs, SiJira, SiTrello, SiAmazondynamodb, SiNextdotjs } from 'react-icons/si'

const skills = [
  {
    category: 'Frontend Development',
    items: [
      { name: 'HTML', icon: FaHtml5, color: 'text-orange-500' },
      { name: 'CSS', icon: FaCss3Alt, color: 'text-blue-400' },
      { name: 'JavaScript', icon: FaJs, color: 'text-yellow-400' },
      { name: 'ReactJS', icon: FaReact, color: 'text-cyan-400' },
      { name: 'Next.js', icon: SiNextdotjs, color: 'text-gray-900' },
      { name: 'Lovable', icon: FaMagic, color: 'text-pink-500', imageSrc: 'https://lovable.dev/img/logo/lovable-logo-icon.svg' },
      { name: 'Despia', icon: FaMobileAlt, color: 'text-indigo-500' },
    ]
  },
  {
    category: 'Backend Development',
    items: [
      { name: 'Python', icon: FaPython, color: 'text-yellow-400' },
      { name: 'Django', icon: SiDjango, color: 'text-green-600' },
      { name: 'Flask', icon: SiFlask, color: 'text-gray-700' },
      { name: 'Node.js', icon: FaNodeJs, color: 'text-green-500' },
      { name: 'NestJS', icon: SiNestjs, color: 'text-red-500' },
      { name: 'GraphQL', icon: SiGraphql, color: 'text-pink-500' },
    ]
  },
  {
    category: 'Database Management',
    items: [
      { name: 'PostgreSQL', icon: SiPostgresql, color: 'text-blue-400' },
      { name: 'MySQL', icon: SiMysql, color: 'text-blue-500' },
      { name: 'MongoDB', icon: SiMongodb, color: 'text-green-500' },
      { name: 'DynamoDB', icon: SiAmazondynamodb, color: 'text-blue-600' },
    ]
  },
  {
    category: 'Cloud & Tools',
    items: [
      { name: 'AWS', icon: FaAws, color: 'text-orange-400' },
      { name: 'Git', icon: FaGitAlt, color: 'text-orange-500' },
      { name: 'Jira', icon: SiJira, color: 'text-blue-500' },
      { name: 'Trello', icon: SiTrello, color: 'text-blue-400' },
      { name: 'Cursor', icon: FaCode, color: 'text-cyan-400' },
      { name: 'Linear', icon: FaTasks, color: 'text-purple-500' },
    ]
  }
]

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-6 lg:px-20 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 text-center">
          Areas of <span className="text-red-500">Expertise</span>
        </h2>
        <p className="text-gray-600 text-center mb-16 max-w-2xl mx-auto">
          Technologies and tools I work with to build wonderful products
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((category, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-6 border border-gray-200 hover:border-red-500 transition-all duration-300 hover:shadow-xl shadow-md flex flex-col min-h-[280px]"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-6">
                {category.category}
              </h3>
              <div className="space-y-4 flex-1">
                {category.items.map((skill, skillIdx) => (
                  <div
                    key={skillIdx}
                    className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-all duration-300 group min-h-[2.5rem]"
                  >
                    {'imageSrc' in skill && skill.imageSrc ? (
                      <img src={skill.imageSrc} alt={skill.name} className="w-8 h-8 object-contain flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                    ) : (
                      <skill.icon className={`text-2xl flex-shrink-0 ${skill.color} group-hover:scale-110 transition-transform duration-300`} />
                    )}
                    <span className="text-gray-700 text-sm font-medium leading-tight">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
