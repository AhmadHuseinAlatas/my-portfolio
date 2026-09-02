import { useState } from 'react'
import StatusBadge from '../components/StatusBadge'
import { Mail, MapPin, Share2, CheckCircle } from 'lucide-react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    // Simulate form submit delay
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
      setFormData({ name: '', email: '', subject: '', message: '' })
    }, 1200)
  }

  return (
    <div className="relative pt-28 pb-20 section-padding">
      {/* Background Orbs */}
      <div className="orb orb-primary w-96 h-96 top-20 -left-20 opacity-20 fixed pointer-events-none" />
      <div className="orb orb-accent w-80 h-80 bottom-20 -right-20 opacity-15 fixed pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <StatusBadge variant="available" label="Open for Opportunities" size="lg" className="mb-4" />
          <h1 className="section-title text-qa-light mb-4">
            Get in <span className="text-gradient">Touch</span>
          </h1>
          <p className="section-subtitle max-w-xl mx-auto">
            Apakah Anda memiliki proyek menarik, penawaran kerja, atau hanya ingin menyapa? Silakan kirim pesan di bawah ini.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          {/* Left Info Column */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <div className="card p-8">
              <h2 className="text-qa-light font-bold text-xl mb-6">Informasi Kontak</h2>

              <div className="flex flex-col gap-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary-500/10 border border-primary-500/20 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div>
                    <h3 className="text-qa-muted text-xs font-mono uppercase tracking-wider">Email</h3>
                    <a href="mailto:ahmadhuseinalataswork@gmail.com" className="text-qa-light font-medium hover:text-primary-400 transition-colors">
                      ahmadhuseinalataswork@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-accent-500/10 border border-accent-500/20 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div>
                    <h3 className="text-qa-muted text-xs font-mono uppercase tracking-wider">Lokasi</h3>
                    <p className="text-qa-light font-medium">Jakarta, Indonesia (Open for Remote)</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center flex-shrink-0">
                    <Share2 className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div>
                    <h3 className="text-qa-muted text-xs font-mono uppercase tracking-wider">Sosial Media</h3>
                    <div className="flex gap-3 mt-2">
                      <a href="https://github.com/AhmadHuseinAlatas" target="_blank" rel="noreferrer" className="text-qa-muted hover:text-qa-light transition-colors text-sm font-medium">GitHub</a>
                      <span className="text-qa-muted">•</span>
                      <a href="https://www.instagram.com/madseint/" target="_blank" rel="noreferrer" className="text-qa-muted hover:text-qa-light transition-colors text-sm font-medium">Instagram</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Availability Card */}
            <div className="glass rounded-2xl p-6 border-l-4 border-l-emerald-400">
              <div className="flex items-center gap-2 mb-2">
                <StatusBadge variant="active" label="Status Saat Ini" size="sm" />
              </div>
              <p className="text-qa-muted text-sm leading-relaxed">
                Tersedia untuk proyek freelance, posisi full-time, maupun konsultasi teknis. Est. respon pesan: <strong>&lt; 24 Jam</strong>.
              </p>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-3">
            <div className="card p-8">
              {submitted ? (
                <div className="py-12 text-center flex flex-col items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mb-2">
                    <CheckCircle className="w-8 h-8 text-emerald-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-qa-light">Pesan Terkirim!</h3>
                  <p className="text-qa-muted max-w-md text-sm leading-relaxed">
                    Terima kasih telah menghubungi. Saya akan membaca pesan Anda dan membalasnya secepat mungkin.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="btn-outline mt-4 text-sm"
                  >
                    Kirim Pesan Lain
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  <h2 className="text-qa-light font-bold text-xl">Kirim Pesan</h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="name" className="text-qa-muted text-sm font-medium">Nama Lengkap</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Ahmad Husein"
                        className="bg-qa-card/80 border border-qa-border rounded-xl px-4 py-3 text-qa-light placeholder-qa-muted focus:outline-none focus:border-primary-500 transition-colors text-sm"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="email" className="text-qa-muted text-sm font-medium">Email Anda</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="email@contoh.com"
                        className="bg-qa-card/80 border border-qa-border rounded-xl px-4 py-3 text-qa-light placeholder-qa-muted focus:outline-none focus:border-primary-500 transition-colors text-sm"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="subject" className="text-qa-muted text-sm font-medium">Subjek / Topik</label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Penawaran Proyek / Pertanyaan"
                      className="bg-qa-card/80 border border-qa-border rounded-xl px-4 py-3 text-qa-light placeholder-qa-muted focus:outline-none focus:border-primary-500 transition-colors text-sm"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="message" className="text-qa-muted text-sm font-medium">Pesan</label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tuliskan pesan atau detail proyek Anda di sini..."
                      className="bg-qa-card/80 border border-qa-border rounded-xl px-4 py-3 text-qa-light placeholder-qa-muted focus:outline-none focus:border-primary-500 transition-colors text-sm resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary justify-center py-3.5 mt-2"
                  >
                    {loading ? 'Mengirim...' : 'Kirim Pesan'}
                    {!loading && (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
