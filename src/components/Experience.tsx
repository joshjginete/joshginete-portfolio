'use client'

const experiences = [
  {
    role: 'Software Engineer',
    company: 'Independent Contractor',
    period: 'Sept 2024 to December 2025',
    description: 'Worked as a full-stack developer using React.JS and Python Django as its core. Build API and integrate third-party tools and application to a web app. Used JIRA Board as software management tool and GitHub for version control.',
    technologies: ['React.JS', 'Python Django', 'JIRA', 'GitHub']
  },
  {
    role: 'Software Engineer',
    company: 'Independent Contractor',
    period: 'Jan 2022 - July 2024',
    description: 'Worked on a project for an Australian based financial management company. The project was to re-engineer their existing web application from AngularJS to MERN stack. We used Bitbucket for version control and JIRA as a software management tool.',
    technologies: ['AngularJS', 'MERN Stack', 'Bitbucket', 'JIRA']
  },
  {
    role: 'Freelancer',
    company: 'Full Stack Developer',
    period: 'Jan 2023 - February 2024',
    description: 'Worked as a full-stack developer using ReactJS, GraphQL and Node.JS as its core. Used JIRA Board as software management tool and GitHub for version control.',
    technologies: ['ReactJS', 'GraphQL', 'Node.JS', 'JIRA', 'GitHub']
  },
  {
    role: 'Freelancer',
    company: 'Full Stack Developer',
    period: 'May 2022 - Nov 2022',
    description: 'Worked on a project for a local based company to improve their internal operations. This project was built using Python - Django and Next.JS as its core. Used GitHub for version control and Trello as a software management tool.',
    technologies: ['Python Django', 'Next.JS', 'GitHub', 'Trello']
  },
  {
    role: 'Software Developer',
    company: 'Mugna Technologies Inc.',
    period: 'Aug 2020 - May 2022',
    description: 'Worked on a client project that uses Shopify liquid template for their e-commerce website. Also worked on an ERP project that uses Python - Django and React as its core. Used Trello as a software management tool and GitHub for version control.',
    technologies: ['Shopify', 'Python Django', 'React', 'Trello', 'GitHub']
  },
  {
    role: 'Software Developer',
    company: 'Ingenuity Global Consulting, Inc.',
    period: 'Jun 2018 - Jun 2020',
    description: 'Worked in an agile environment as a frontend and backend developer using Python - Django framework and React. Was part of the team that built a continuous auditing system which helped improve the client\'s organizational workflow. Developed an Events Booking App for both web and mobile.',
    technologies: ['Python Django', 'React', 'Agile', 'Mobile Development']
  }
]

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-6 lg:px-20 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 text-center">
          Work <span className="text-red-500">Experience</span>
        </h2>
        <p className="text-gray-600 text-center mb-16 max-w-2xl mx-auto">
          My professional journey in software development
        </p>

        <div className="space-y-6">
          {experiences.map((exp, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-8 border border-gray-200 hover:border-red-500 transition-all duration-300 hover:shadow-xl shadow-md"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{exp.role}</h3>
                  <p className="text-red-500 font-semibold text-lg">{exp.company}</p>
                </div>
                <div className="text-gray-600 mt-2 md:mt-0 md:text-right">
                  <p className="font-medium">{exp.period}</p>
                </div>
              </div>
              
              <p className="text-gray-700 leading-relaxed mb-4">
                {exp.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {exp.technologies.map((tech, techIdx) => (
                  <span
                    key={techIdx}
                    className="px-3 py-1 text-sm bg-red-50 text-red-600 rounded-lg border border-red-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
