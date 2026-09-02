import { useState, useEffect } from 'react'
import StatusBadge from '../components/StatusBadge'

function TypewriterName() {
  const fullText = 'Ahmad Husein Alatas'
  const [displayText, setDisplayText] = useState('')
  const [isTyping, setIsTyping] = useState(true)

  useEffect(() => {
    let i = 0
    let isDeleting = false
    let timer

    const tick = () => {
      setIsTyping(true)
      if (!isDeleting) {
        setDisplayText(fullText.slice(0, i + 1))
        i += 1
        if (i === fullText.length) {
          isDeleting = true
          setIsTyping(false)
          timer = setTimeout(tick, 2600)
          return
        }
      } else {
        setDisplayText(fullText.slice(0, i - 1))
        i -= 1
        if (i === 0) {
          isDeleting = false
          setIsTyping(false)
          timer = setTimeout(tick, 900)
          return
        }
      }

      timer = setTimeout(tick, isDeleting ? 52 : 92)
    }

    timer = setTimeout(tick, 400)
    return () => clearTimeout(timer)
  }, [])

  const firstName = 'Ahmad'
  const middleName = 'Husein'
  const firstEnd = firstName.length
  const middleStart = firstEnd + 1
  const middleEnd = middleStart + middleName.length
  const firstPart = displayText.slice(0, Math.min(displayText.length, firstEnd))
  const middlePart = displayText.length > middleStart
    ? displayText.slice(middleStart, Math.min(displayText.length, middleEnd))
    : ''
  const lastPart = displayText.length > middleEnd
    ? displayText.slice(middleEnd)
    : ''

  return (
    <h1 className="min-h-[1.16em] whitespace-nowrap text-[2rem] sm:text-5xl xl:text-6xl font-extrabold tracking-tight font-display text-qa-light leading-[1.04]">
      <span>{firstPart}</span>
      {displayText.length > firstEnd && <span> </span>}
      {middlePart && <span className="text-gradient">{middlePart}</span>}
      {lastPart && <span>{lastPart}</span>}
      <span className={`inline-block w-[0.16em] h-[0.78em] bg-qa-pass align-baseline ml-1 rounded-sm ${!isTyping ? 'animate-pulse' : ''}`} />
    </h1>
  )
}

export default function Home() {
  return (
    <div className="page-shell space-y-20">
      <section className="min-h-[calc(100vh-7rem)] flex flex-col-reverse lg:flex-row items-center justify-between gap-12 pt-6">
        <div className="flex-1 flex flex-col items-start text-left space-y-6 max-w-2xl animate-fade-in">
          <StatusBadge label="Available for Work" variant="pass" />

          <div className="space-y-3">
            <p className="text-qa-muted font-mono text-sm tracking-widest uppercase">
              Hello, I'm
            </p>
            <TypewriterName />
            <p className="text-xl sm:text-2xl font-mono font-semibold text-qa-pass pt-1">
              Software Quality Assurance Engineer
            </p>
          </div>

          <p className="text-qa-muted text-base md:text-lg leading-relaxed">
            Saya memastikan kualitas dan keandalan produk digital melalui <strong className="text-qa-light">pengujian menyeluruh dan terstruktur</strong>. Spesialis dalam Manual dan Automated Testing untuk menjamin software bebas bug.
          </p>

          <div className="grid grid-cols-3 gap-3 w-full max-w-xl py-2">
            {[
              ['Manual', 'Testing'],
              ['API', 'Validation'],
              ['Auto', 'Testing'],
            ].map(([value, label]) => (
              <div key={value} className="premium-panel px-4 py-3">
                <div className="text-qa-light font-display text-lg sm:text-xl font-extrabold">{value}</div>
                <div className="text-qa-muted text-[10px] sm:text-[11px] font-mono uppercase tracking-wider">{label}</div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-start gap-3 sm:gap-4 pt-2">
            <a href="#projects" className="btn-primary">
              Lihat Proyek
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a href="/cv.pdf" download className="btn-outline group">
              Download CV
              <svg className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
            </a>
            <a href="#contact" className="text-qa-light hover:text-qa-pass text-sm font-mono transition-colors underline underline-offset-4 hidden sm:inline-block">
              Hubungi Saya
            </a>
          </div>

          <div className="flex items-center gap-4 pt-4 border-t border-qa-border/60 w-full">
            <span className="text-qa-muted text-xs font-mono uppercase tracking-wider">Find me on</span>
            <a href="https://github.com/AhmadHuseinAlatas" target="_blank" rel="noreferrer" className="text-qa-light hover:text-qa-pass text-sm font-mono transition-colors underline underline-offset-4">
              GitHub
            </a>
            <span className="text-qa-muted">/</span>
            <a href="https://www.instagram.com/madseint/" target="_blank" rel="noreferrer" className="text-qa-light hover:text-qa-pass text-sm font-mono transition-colors underline underline-offset-4">
              Instagram
            </a>
          </div>
        </div>

        <div className="w-full lg:w-auto flex justify-center lg:justify-end">
          <div style={{ perspective: '1000px' }} className="w-56 h-56 sm:w-72 sm:h-72 lg:w-80 lg:h-80 xl:w-96 xl:h-96 shrink-0 animate-float-soft">
            <div
              style={{
                width: '100%',
                height: '100%',
                position: 'relative',
                transformStyle: 'preserve-3d',
                transition: 'transform 0.7s cubic-bezier(0.4, 0.2, 0.2, 1)',
              }}
              className="flip-card-inner"
            >
              <div
                style={{
                  position: 'absolute',
                  width: '100%',
                  height: '100%',
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  borderRadius: '1.5rem',
                  overflow: 'hidden',
                  border: '1px solid rgba(52, 211, 153, 0.45)',
                  boxShadow: '0 30px 80px -45px rgba(16, 185, 129, 0.8)',
                }}
              >
                <img src="/profile.jpg" alt="Ahmad Husein Alatas" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', filter: 'grayscale(1)' }} />
              </div>

              <div
                style={{
                  position: 'absolute',
                  width: '100%',
                  height: '100%',
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                  borderRadius: '1.5rem',
                  overflow: 'hidden',
                  border: '1px solid rgba(52, 211, 153, 0.65)',
                  boxShadow: '0 30px 90px -42px rgba(16, 185, 129, 0.9)',
                }}
              >
                <img src="/profile2.gif" alt="Ahmad Husein Alatas - animated" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="premium-panel p-8 sm:p-12 space-y-6 text-left">
        <h2 className="text-2xl font-bold text-qa-light font-display flex items-center gap-3">
          <span className="text-qa-pass font-mono text-lg">&gt;</span> About My QA Mindset
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-qa-muted text-sm leading-relaxed">
          <p>
            Berlatar belakang pendidikan Teknik Informatika di <strong className="text-qa-light">Universitas Gunadarma</strong>, saya membentuk ketelitian tinggi melalui pengujian manual, penyusunan Test Case, dan pelaporan Bug secara terstruktur.
          </p>
          <p>
            Saya tidak hanya melihat apakah sebuah fitur berjalan, tetapi juga memastikan standar kualitas tertinggi terpenuhi, mengurangi risiko, dan memberikan pengalaman pengguna yang lebih stabil.
          </p>
        </div>
      </section>
    </div>
  )
}
