import { useState } from 'react'
import { Link } from 'react-router-dom'
import LoadingScreen from '../components/LoadingScreen'

export default function Landing() {
  const [isLoading, setIsLoading] = useState(true)

  return (
    <div className="min-h-screen bg-qa-bg text-qa-light flex flex-col justify-center items-center relative overflow-hidden font-sans">
      {/* 1. QA Terminal Loading Screen */}
      {isLoading && (
        <LoadingScreen onComplete={() => setIsLoading(false)} />
      )}

      {/* 2. Hero Section after loading */}
      <div
        className={`w-full max-w-4xl px-6 py-12 transition-all duration-700 ease-out flex flex-col items-center text-center ${
          isLoading
            ? 'opacity-0 translate-y-8 pointer-events-none'
            : 'opacity-100 translate-y-0'
        }`}
      >
        {/* Quality Verified Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-qa-pass/10 border border-qa-pass/30 text-qa-pass font-mono text-xs font-semibold mb-8 box-glow-pass">
          <span className="w-2 h-2 rounded-full bg-qa-pass animate-pulse" />
          SYSTEM_VERIFIED // QA ENGINEER
        </div>

        {/* Name */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight font-display text-qa-light mb-6">
          Ahmad Husein <span className="text-qa-pass text-glow-pass">Alatas</span>
        </h1>

        {/* Credentials & Tagline */}
        <p className="text-base sm:text-xl text-qa-muted max-w-2xl leading-relaxed mb-4">
          Lulusan <span className="text-qa-light font-medium">Universitas Gunadarma</span> dengan passion tinggi dalam Software Quality Assurance (QA) & Test Automation.
        </p>

        <p className="text-sm sm:text-base text-qa-muted/90 max-w-xl font-mono bg-qa-card border border-qa-border p-4 rounded-xl mb-10 text-left sm:text-center">
          <span className="text-qa-pass font-bold">&gt;</span> Menggabungkan <span className="text-qa-light">ketelitian sistematis</span> dengan <span className="text-qa-light">pemahaman teknis mendalam</span> untuk menghadirkan perangkat lunak berkualitas dan bebas bug.
        </p>

        {/* CTA Button */}
        <Link
          to="/home"
          className="inline-flex items-center gap-3 px-8 py-4 bg-qa-pass hover:bg-qa-pass-glow text-qa-bg font-extrabold rounded-xl text-base transition-all duration-200 hover:scale-105 shadow-lg shadow-qa-pass/25 cursor-pointer font-mono"
        >
          <span>MASUK KE PORTOFOLIO</span>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </Link>
      </div>

      {/* Decorative Grid Line */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e2638_1px,transparent_1px),linear-gradient(to_bottom,#1e2638_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20 pointer-events-none -z-10" />
    </div>
  )
}
