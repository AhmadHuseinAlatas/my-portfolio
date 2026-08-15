import StatusBadge from '../components/StatusBadge'
import Timeline from '../components/Timeline'

const experiences = [
  {
    year: 'Mei 2023 — Juli 2023',
    title: 'Multimedia Designer & Website Programmer',
    company: 'seactiv.com',
    location: 'Remote / Indonesia',
    description: 'Bertanggung jawab dalam merancang desain multimedia serta melakukan pemrograman fungsionalitas website perusahaan.',
    tags: ['Web Development', 'Multimedia Design', 'Programming'],
    badge: 'verified',
    current: false,
  },
  {
    year: '2025 — 2026',
    title: 'Asisten Dosen & Tutor',
    company: 'Laboratorium Sistem Informasi Gunadarma',
    location: 'Depok, Indonesia',
    description: 'Bekerja selama 2 periode (1 tahun) sebagai asisten laboratorium dan tutor praktikum untuk mendukung kegiatan akademik mahasiswa.',
    tags: ['Teaching', 'Mentoring', 'Information Systems', 'Academic'],
    badge: 'verified',
    current: false,
  },
]

const education = [
  {
    year: '2020 — 2023',
    title: 'Sekolah Menengah Kejuruan',
    company: 'SMKN 19 Jakarta',
    location: 'Jakarta, Indonesia',
    description: 'Menempuh pendidikan menengah kejuruan sebagai pondasi awal dalam pengembangan keterampilan teknis dan logika.',
    tags: ['SMK', 'Teknik', 'Lulus'],
    badge: 'passed',
    current: false,
  },
  {
    year: '2023 — Sekarang',
    title: 'S1 Sistem Informasi',
    company: 'Universitas Gunadarma',
    location: 'Depok, Indonesia',
    description: 'Saat ini menempuh pendidikan sarjana di jurusan Sistem Informasi. Berstatus sebagai mahasiswa aktif di Semester 6.',
    tags: ['Sistem Informasi', 'Semester 6', 'Mahasiswa Aktif'],
    badge: 'active',
    current: true,
  },
]

export default function Experience() {
  return (
    <div className="relative pt-28 pb-20 section-padding">
      {/* Background Orbs */}
      <div className="orb orb-primary w-96 h-96 top-20 -left-20 opacity-20 fixed pointer-events-none" />
      <div className="orb orb-accent w-80 h-80 bottom-20 -right-20 opacity-15 fixed pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <div className="relative mb-24">
          <div className="absolute inset-0 bg-emerald-500/10 blur-[100px] rounded-full pointer-events-none" />
          <div className="relative bg-[#161b22]/80 backdrop-blur-xl border border-[#30363d] rounded-3xl p-8 md:p-12 text-center max-w-4xl mx-auto shadow-[0_0_40px_rgba(16,185,129,0.1)]">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm font-mono font-medium mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Career Journey
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 tracking-tight leading-tight">
              Experience <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">&</span> Education
            </h1>
            
            <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
              Perjalanan karir profesional dan latar belakang pendidikan dalam dunia <strong className="text-emerald-400 font-medium">Software Quality Assurance</strong> serta <strong className="text-emerald-400 font-medium">Pengembangan Sistem</strong>.
            </p>
            
            {/* Decorative Grid/Lines */}
            <div className="flex justify-center gap-2 mt-10">
              <div className="w-16 h-1 rounded-full bg-gradient-to-r from-transparent to-emerald-500/50" />
              <div className="w-16 h-1 rounded-full bg-emerald-500" />
              <div className="w-16 h-1 rounded-full bg-gradient-to-l from-transparent to-emerald-500/50" />
            </div>
          </div>
        </div>

        {/* Experience Section */}
        <div className="mb-20">
          <div className="flex items-center gap-3 mb-10 justify-center">
            <span className="text-2xl">💼</span>
            <h2 className="text-2xl font-bold text-white">Pengalaman Kerja</h2>
          </div>
          <Timeline items={experiences} />
        </div>

        {/* Education Section */}
        <div>
          <div className="flex items-center gap-3 mb-10 justify-center">
            <span className="text-2xl">🎓</span>
            <h2 className="text-2xl font-bold text-white">Pendidikan</h2>
          </div>
          <Timeline items={education} />
        </div>
      </div>
    </div>
  )
}
