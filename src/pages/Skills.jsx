import { useEffect, useState } from 'react'
import StatusBadge from '../components/StatusBadge'

const qaSkills = [
  { name: 'Manual Testing & Test Case Design', level: 95, status: 'VERIFIED' },
  { name: 'API Testing (Postman & Newman)', level: 90, status: 'PASSED' },
  { name: 'Bug Reporting & Tracking (Jira)', level: 92, status: 'PASSED' },
  { name: 'UI Automation (Selenium / Cypress)', level: 75, status: 'IN PROGRESS' },
  { name: 'SDLC & Testing Types (Regression, Smoke)', level: 88, status: 'VERIFIED' },
]

const softSkills = [
  { name: 'Analytical & Critical Thinking', icon: '🧠', desc: 'Kemampuan menganalisis masalah secara sistematis dan menemukan akar penyebab bug.' },
  { name: 'Attention to Detail', icon: '🔍', desc: 'Ketelitian tinggi dalam memeriksa setiap aspek aplikasi untuk memastikan kualitas.' },
  { name: 'Communication & Reporting', icon: '💬', desc: 'Mampu menyusun laporan bug yang jelas dan berkomunikasi efektif dengan tim developer.' },
  { name: 'Team Collaboration', icon: '🤝', desc: 'Terbiasa bekerja dalam tim lintas fungsi menggunakan metodologi Agile/Scrum.' },
  { name: 'Time Management', icon: '⏱️', desc: 'Manajemen waktu yang baik dalam mengelola prioritas pengujian dan deadline rilis.' },
  { name: 'Adaptability & Fast Learner', icon: '🚀', desc: 'Cepat beradaptasi dengan teknologi dan tools baru dalam lingkungan yang dinamis.' },
]

const tools = [
  { name: 'Postman', category: 'API Testing' },
  { name: 'Jira', category: 'Bug Tracking' },
  { name: 'Selenium', category: 'Automation' },
  { name: 'Cypress', category: 'Automation' },
  { name: 'Git & GitHub', category: 'Version Control' },
  { name: 'VS Code', category: 'IDE' },
  { name: 'Chrome DevTools', category: 'Debugging' },
  { name: 'Figma', category: 'UI Reference' },
  { name: 'MySQL', category: 'Database' },
  { name: 'Trello', category: 'Project Mgmt' },
  { name: 'Slack', category: 'Communication' },
  { name: 'Google Sheets', category: 'Test Docs' },
]

function SkillProgressBar({ name, level, status, isVisible, delay = 0 }) {
  const [animatedWidth, setAnimatedWidth] = useState(0)

  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        setAnimatedWidth(level)
      }, delay)
      return () => clearTimeout(timer)
    }
  }, [isVisible, level, delay])

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between font-mono text-xs">
        <span className="text-qa-light font-medium">{name}</span>
        <div className="flex items-center gap-2">
          <span className="text-qa-pass font-bold">{animatedWidth}%</span>
          <StatusBadge label={status} variant={status === 'IN PROGRESS' ? 'progress' : 'pass'} />
        </div>
      </div>

      {/* Progress Bar Container with Smooth Transition */}
      <div className="w-full h-2.5 bg-qa-bg rounded-full border border-qa-border overflow-hidden p-0.5">
        <div
          className="h-full bg-gradient-to-r from-emerald-600 to-qa-pass rounded-full transition-all duration-1000 ease-out shadow-sm shadow-qa-pass/30"
          style={{ width: `${animatedWidth}%` }}
        />
      </div>
    </div>
  )
}

function SoftSkillCard({ name, icon, desc, delay = 0 }) {
  return (
    <div
      className="bg-[#161b22] border border-[#30363d] rounded-2xl p-6 hover:-translate-y-[5px] hover:shadow-[0_12px_40px_-12px_rgba(16,185,129,0.35)] hover:border-emerald-500/50 transition-all duration-300 ease-out group"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="text-3xl mb-4 group-hover:scale-110 transition-transform duration-300">{icon}</div>
      <h3 className="text-white font-bold text-sm mb-2 group-hover:text-emerald-400 transition-colors duration-300">{name}</h3>
      <p className="text-gray-500 text-xs leading-relaxed">{desc}</p>
    </div>
  )
}

export default function Skills() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Trigger smooth entry animation after component mounts
    const timer = setTimeout(() => {
      setIsVisible(true)
    }, 150)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
      {/* Header */}
      <div className="relative">
        <div className="absolute inset-0 bg-emerald-500/10 blur-[100px] rounded-full pointer-events-none" />
        <div className="relative text-center max-w-3xl mx-auto space-y-4 bg-[#161b22]/80 backdrop-blur-xl border border-[#30363d] rounded-3xl p-8 md:p-12 shadow-[0_0_40px_rgba(16,185,129,0.1)]">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm font-mono font-medium">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            SKILL AUDIT REPORT
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-display tracking-tight">
            Verified <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">Skill Set</span>
          </h1>
          <p className="text-gray-400 text-sm md:text-base leading-relaxed max-w-xl mx-auto">
            Tingkat penguasaan teknis dalam <strong className="text-emerald-400 font-medium">Software Quality Assurance</strong>, soft skills profesional, serta tools yang dikuasai.
          </p>
          <div className="flex justify-center gap-2 mt-6">
            <div className="w-12 h-1 rounded-full bg-gradient-to-r from-transparent to-emerald-500/50" />
            <div className="w-12 h-1 rounded-full bg-emerald-500" />
            <div className="w-12 h-1 rounded-full bg-gradient-to-l from-transparent to-emerald-500/50" />
          </div>
        </div>
      </div>

      {/* Technical QA Skills */}
      <div className="max-w-3xl mx-auto">
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-8 space-y-6">
          <h2 className="text-xl font-bold text-white font-display flex items-center justify-between border-b border-[#30363d] pb-4">
            <span>🧪 Technical QA Skills</span>
            <span className="font-mono text-xs text-emerald-400">{qaSkills.length} AUDITED</span>
          </h2>
          <div className="space-y-6">
            {qaSkills.map((s, idx) => (
              <SkillProgressBar
                key={s.name}
                {...s}
                isVisible={isVisible}
                delay={idx * 120}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Soft Skills */}
      <div>
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
            🎯 Soft Skills
          </h2>
          <p className="text-gray-500 text-sm mt-2">Kemampuan non-teknis yang mendukung performa profesional di dunia kerja.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {softSkills.map((skill, idx) => (
            <SoftSkillCard key={skill.name} {...skill} delay={idx * 80} />
          ))}
        </div>
      </div>

      {/* Tools & Platforms */}
      <div>
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
            🛠️ Tools & Platforms
          </h2>
          <p className="text-gray-500 text-sm mt-2">Tools dan platform yang saya gunakan dalam alur kerja sehari-hari.</p>
        </div>
        <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
          {tools.map((tool) => (
            <div
              key={tool.name}
              className="group relative bg-[#161b22] border border-[#30363d] rounded-xl px-5 py-3 hover:border-emerald-500/50 hover:-translate-y-1 hover:shadow-[0_8px_30px_-8px_rgba(16,185,129,0.3)] transition-all duration-300 ease-out cursor-default"
            >
              <span className="text-white text-sm font-medium group-hover:text-emerald-400 transition-colors duration-300">{tool.name}</span>
              <span className="block text-[10px] font-mono text-gray-600 mt-0.5 group-hover:text-emerald-600 transition-colors duration-300">{tool.category}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Summary Stats */}
      <div className="max-w-4xl mx-auto">
        <div className="bg-[#161b22]/80 backdrop-blur-xl border border-[#30363d] rounded-2xl p-8 md:p-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="space-y-2">
              <div className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">5+</div>
              <p className="text-gray-500 text-xs font-mono uppercase tracking-wider">Technical Skills</p>
            </div>
            <div className="space-y-2">
              <div className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">6</div>
              <p className="text-gray-500 text-xs font-mono uppercase tracking-wider">Soft Skills</p>
            </div>
            <div className="space-y-2">
              <div className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">12+</div>
              <p className="text-gray-500 text-xs font-mono uppercase tracking-wider">Tools Mastered</p>
            </div>
            <div className="space-y-2">
              <div className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">90%</div>
              <p className="text-gray-500 text-xs font-mono uppercase tracking-wider">Avg. Proficiency</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
