'use client'

// Uncomment when adding GitHub and Live Demo links
// import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'

const projects = [
  {
    title: 'Multi-Payment Application',
    description: 'Part of the engineering team as a backend developer using Python Django. Built a robust multi-payment system that accepts different currencies and cryptocurrency transactions, supporting both deposit and payout operations. Implemented secure payment gateways and real-time currency conversion for seamless international transactions.',
    technologies: ['Python', 'Django', 'PostgreSQL'],
    // github: '#',
    // live: '#',
  },
  {
    title: 'Healthcare Marketplace',
    description: 'Developed an Australian-based healthcare marketplace platform where people can browse and order consumables. The application features a comprehensive product catalog, shopping cart, order management, and secure checkout process. Built with modern technologies to ensure scalability and performance.',
    technologies: ['Next.js', 'Node.js', 'PostgreSQL', 'DynamoDB', 'AWS'],
    // github: '#',
    // live: '#',
  },
  {
    title: 'Financial Management Web App',
    description: 'Successfully re-engineered an Australian financial management company\'s legacy web application from AngularJS to modern MERN stack. This migration significantly improved application performance, user experience, and code maintainability while preserving all existing functionality and data integrity.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'JIRA'],
    // github: '#',
    // live: '#',
  },
  {
    title: 'Continuous Auditing System',
    description: 'Architected and developed a comprehensive continuous auditing system that transformed the client\'s organizational workflow. The system provides real-time monitoring, automated compliance checks, and detailed reporting capabilities, significantly reducing manual audit time and improving accuracy.',
    technologies: ['Python', 'Django', 'React', 'PostgreSQL', 'Celery'],
    // github: '#',
    // live: '#',
  },
  {
    title: 'Events Booking Application',
    description: 'Created a versatile cross-platform events booking application for both web and mobile platforms. Users can discover events, check availability, make reservations, and manage their bookings seamlessly. Features include calendar integration, payment processing, and push notifications for booking confirmations.',
    technologies: ['Python Django', 'React', 'React Native', 'PostgreSQL', 'Stripe'],
    // github: '#',
    // live: '#',
  },
  {
    title: 'E-Commerce Platform',
    description: 'Customized and enhanced a Shopify-based e-commerce platform with tailored features and third-party integrations. Implemented custom liquid templates, payment gateway integrations, inventory management, and marketing automation tools to boost sales and improve customer experience.',
    technologies: ['Shopify', 'Liquid', 'JavaScript', 'CSS', 'Shopify API'],
    // github: '#',
    // live: '#',
  },
  {
    title: 'Internal Operations Management',
    description: 'Designed and built a comprehensive internal operations management system that streamlined business processes for a local company. Features include workflow automation, task management, resource allocation, reporting dashboards, and team collaboration tools that improved operational efficiency by 40%.',
    technologies: ['Python Django', 'Next.js', 'PostgreSQL', 'Trello API', 'Redis'],
    // github: '#',
    // live: '#',
  },
  {
    title: 'Full Stack Web Application',
    description: 'Developed a feature-rich full-stack web application with extensive third-party integrations including payment processors, analytics tools, and communication APIs. Built with a focus on scalability, security, and user experience, serving thousands of active users daily.',
    technologies: ['React.JS', 'Python Django', 'REST API', 'GitHub', 'Docker'],
    // github: '#',
    // live: '#',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-6 lg:px-20 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 text-center">
          Featured <span className="text-red-500">Projects</span>
        </h2>
        <p className="text-gray-600 text-center mb-16 max-w-2xl mx-auto">
          Some of the wonderful products I&apos;ve helped build
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl overflow-hidden border border-gray-200 hover:border-red-500 transition-all duration-300 hover:shadow-xl shadow-md group"
            >
              <div className="h-48 bg-gradient-to-br from-red-50 to-red-100 flex items-center justify-center">
                <div className="text-6xl">💼</div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-red-500 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-700 mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIdx) => (
                    <span
                      key={techIdx}
                      className="px-3 py-1 text-xs bg-red-50 text-red-600 rounded-lg border border-red-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Uncomment to add GitHub and Live Demo links */}
                {/* <div className="flex gap-4">
                  <a
                    href={project.github}
                    className="flex items-center gap-2 text-gray-300 hover:text-red-500 transition-colors"
                  >
                    <FaGithub />
                    <span className="text-sm">Code</span>
                  </a>
                  <a
                    href={project.live}
                    className="flex items-center gap-2 text-gray-300 hover:text-red-500 transition-colors"
                  >
                    <FaExternalLinkAlt />
                    <span className="text-sm">Live Demo</span>
                  </a>
                </div> */}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
