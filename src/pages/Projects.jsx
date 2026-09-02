import { useState, useEffect } from 'react'
import { X } from 'lucide-react'
import ProjectCard from '../components/ProjectCard'

const projectsData = [
  {
    id: 1,
    title: 'E-Commerce Test Automation Framework',
    description: 'Kerangka kerja pengujian end-to-end menggunakan Cypress untuk memastikan seluruh alur transaksi e-commerce berjalan mulus tanpa bug.',
    tags: ['Cypress', 'JavaScript', 'Mocha', 'Chai', 'GitHub Actions'],
    category: 'Automation',
    liveUrl: '',
    repoUrl: 'https://github.com/AhmadHuseinAlatas',
    status: 'active',
    featured: true,
    icon: 'AUTO',
  },
  {
    id: 2,
    title: 'Fintech API Testing Suite',
    description: 'Kumpulan pengujian API komprehensif untuk sistem pembayaran fintech menggunakan Postman dan Newman, terintegrasi dengan Jenkins pipeline.',
    tags: ['Postman', 'Newman', 'API Testing', 'Jenkins', 'JSON'],
    category: 'API Testing',
    liveUrl: '',
    repoUrl: 'https://github.com/AhmadHuseinAlatas',
    status: 'verified',
    featured: true,
    icon: 'API',
  },
  {
    id: 3,
    title: 'ERP System Manual Test Plan',
    description: 'Dokumen perencanaan pengujian komprehensif untuk sistem ERP enterprise, mencakup test case dan skenario edge-case kompleks.',
    tags: ['TestRail', 'Jira', 'Test Case Design', 'Requirement Analysis'],
    category: 'Manual Testing',
    liveUrl: '',
    repoUrl: '',
    status: 'passed',
    featured: false,
    icon: 'QA',
  },
  {
    id: 4,
    title: 'Portfolio Website',
    description: 'Website portofolio pribadi yang dibangun dengan React dan Tailwind CSS, menampilkan pengalaman, skill, dan proyek yang telah dikerjakan.',
    tags: ['React', 'Tailwind CSS', 'Vite', 'JavaScript'],
    category: 'Web Dev',
    liveUrl: '',
    repoUrl: 'https://github.com/AhmadHuseinAlatas/my-portfolio',
    image: '/portfolio-preview.jpg',
    status: 'active',
    featured: false,
    icon: 'WEB',
  },
]

const categories = ['All', 'Automation', 'API Testing', 'Manual Testing', 'Web Dev']

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedImage, setSelectedImage] = useState(null)

  useEffect(() => {
    const els = document.querySelectorAll('.animate-on-scroll')
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => e.isIntersecting && e.target.classList.add('visible'))
    }, { threshold: 0.12 })
    els.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [activeCategory])

  const filteredProjects = activeCategory === 'All'
    ? projectsData
    : projectsData.filter(p => p.category === activeCategory)

  return (
    <div className="page-shell">
      <div className="max-w-7xl mx-auto relative z-10">
        <header className="mb-12 md:mb-16 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm font-mono font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              Featured Portfolio
            </div>
            <h1 className="section-title text-qa-light">
              Selected <span className="text-gradient">Projects</span>
            </h1>
            <p className="section-subtitle max-w-2xl">
              Kumpulan proyek terbaik yang pernah saya bangun, mulai dari <strong className="text-emerald-400 font-medium">test automation</strong>, <strong className="text-emerald-400 font-medium">API testing</strong>, hingga <strong className="text-emerald-400 font-medium">web development</strong>.
            </p>
          </div>

          <div className="premium-panel p-5">
            <p className="text-xs font-mono uppercase tracking-wider text-qa-muted mb-3">Project coverage</p>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="text-3xl font-display font-extrabold text-qa-light">{projectsData.length}</div>
                <div className="text-xs text-qa-muted">case studies</div>
              </div>
              <div>
                <div className="text-3xl font-display font-extrabold text-gradient">4</div>
                <div className="text-xs text-qa-muted">focus areas</div>
              </div>
            </div>
          </div>
        </header>

        <div className="flex justify-center flex-wrap gap-2 mb-10">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-xl font-medium text-sm transition-all duration-300 cursor-pointer ${
                activeCategory === cat
                  ? 'bg-emerald-500/15 text-qa-active border border-emerald-500/40 shadow-[0_0_20px_rgba(16,185,129,0.2)] -translate-y-0.5'
                  : 'bg-qa-panel border border-qa-panel-border text-qa-muted hover:text-qa-light hover:border-emerald-500/30 hover:-translate-y-0.5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="text-center mb-8">
          <span className="text-qa-muted text-xs font-mono">
            Menampilkan {filteredProjects.length} dari {projectsData.length} proyek
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {filteredProjects.map((project, idx) => (
            <div key={project.id} className="animate-on-scroll" style={{ transitionDelay: `${idx * 90}ms` }}>
              <ProjectCard {...project} onImageClick={setSelectedImage} />
            </div>
          ))}
        </div>
      </div>

      {/* Zoom Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-300"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-5xl w-full max-h-[90vh] flex flex-col items-center justify-center">
            <button 
              className="absolute -top-12 right-0 md:-right-12 p-2 bg-qa-panel border border-qa-panel-border rounded-full text-qa-muted hover:text-emerald-400 hover:border-emerald-500/50 transition-colors z-[110]"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImage(null);
              }}
            >
              <X className="w-6 h-6" />
            </button>
            <img 
              src={selectedImage} 
              alt="Project Fullscreen" 
              className="w-auto h-auto max-w-full max-h-[85vh] object-contain rounded-xl shadow-[0_0_50px_rgba(16,185,129,0.3)] border border-emerald-500/30 animate-in zoom-in-95 duration-300"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>
      )}
    </div>
  )
}
