import { useNavigate } from 'react-router-dom'
import { FileText, Briefcase, BookOpen } from 'lucide-react'

function LandingPage() {
  const navigate = useNavigate()

  const tools = [
    {
      icon: FileText,
      title: 'Resume Builder',
      description: 'Build an ATS-friendly resume with live preview, templates, and scoring. Export to PDF or copy as text.',
      path: '/resume/',
      external: true,
    },
    {
      icon: Briefcase,
      title: 'Job Tracker',
      description: 'Track job applications, match scores, daily digest, and submission proof—all in one place.',
      path: '/jobs/',
      external: true,
    },
    {
      icon: BookOpen,
      title: 'Placement Readiness',
      description: 'Analyze job descriptions, extract skills, get round-wise checklists, 7-day plans, and interview prep.',
      path: '/dashboard',
      external: false,
    },
  ]

  const handleToolClick = (tool) => {
    if (tool.external) {
      window.location.href = tool.path
    } else {
      navigate(tool.path)
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="flex-1 flex items-center justify-center bg-gradient-to-br from-primary/10 via-white to-primary/5 px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Placement Hub
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8">
            One platform for your resume, job tracking, and placement prep
          </p>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="py-12 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {tools.map((tool, index) => {
              const Icon = tool.icon
              return (
                <button
                  key={index}
                  type="button"
                  onClick={() => handleToolClick(tool)}
                  className="text-left bg-white border border-gray-200 rounded-xl p-8 shadow-sm hover:shadow-md hover:border-primary/30 transition-all duration-200 group"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {tool.title}
                  </h3>
                  <p className="text-gray-600">{tool.description}</p>
                  <span className="inline-block mt-4 text-primary font-medium">
                    Open →
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-50 border-t border-gray-200 py-8 px-4">
        <div className="max-w-6xl mx-auto text-center text-gray-600">
          <p>&copy; {new Date().getFullYear()} Placement Hub. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage
