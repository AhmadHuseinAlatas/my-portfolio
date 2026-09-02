import { useState, useRef } from 'react'
import { ZoomIn } from 'lucide-react'

export default function ProjectCard({
  title,
  description,
  tags = [],
  liveUrl,
  repoUrl,
  status = 'active',
  featured = false,
  icon = 'QA',
  image,
  onImageClick,
}) {
  const cardRef = useRef(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)

  const handleMouseMove = (e) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const rotateX = ((y - centerY) / centerY) * -8
    const rotateY = ((x - centerX) / centerX) * 8
    setTilt({ x: rotateX, y: rotateY })
  }

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 })
    setIsHovered(false)
  }

  const statusConfig = {
    active: { label: 'Active', color: 'bg-emerald-500', textColor: 'text-emerald-400', borderColor: 'border-emerald-500/30' },
    verified: { label: 'Verified', color: 'bg-blue-500', textColor: 'text-blue-400', borderColor: 'border-blue-500/30' },
    passed: { label: 'Completed', color: 'bg-purple-500', textColor: 'text-purple-400', borderColor: 'border-purple-500/30' },
    progress: { label: 'In Progress', color: 'bg-amber-500', textColor: 'text-amber-400', borderColor: 'border-amber-500/30' },
  }

  const st = statusConfig[status] || statusConfig.active

  return (
    <article
      ref={cardRef}
      className="relative group cursor-default"
      style={{
        perspective: '1000px',
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className="relative bg-qa-panel/90 border border-qa-panel-border rounded-2xl p-6 md:p-7 flex flex-col gap-5 h-full overflow-hidden transition-all duration-300 ease-out"
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) ${isHovered ? 'translateY(-8px)' : 'translateY(0)'}`,
          transformStyle: 'preserve-3d',
          boxShadow: isHovered
            ? '0 20px 60px -15px rgba(16, 185, 129, 0.35), 0 0 0 1px rgba(52, 211, 153, 0.3)'
            : '0 4px 20px -5px rgba(0, 0, 0, 0.3)',
          transition: 'transform 0.15s ease-out, box-shadow 0.3s ease-out',
        }}
      >
        {/* Animated gradient border glow on hover */}
        <div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: 'linear-gradient(135deg, rgba(52,211,153,0.15) 0%, transparent 50%, rgba(20,184,166,0.15) 100%)',
          }}
        />

        {/* Featured ribbon */}
        {featured && (
          <div className="absolute top-4 right-4 px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[10px] font-mono font-bold uppercase tracking-wider">
            Featured
          </div>
        )}

        {/* Icon & Status */}
        <div className="flex items-start gap-4 relative z-10">
          <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 font-mono font-extrabold text-sm flex items-center justify-center group-hover:scale-105 group-hover:-rotate-2 transition-all duration-500 ease-out">
            {icon}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-qa-light font-bold text-lg leading-tight group-hover:text-emerald-400 transition-colors duration-300 pr-16">
              {title}
            </h3>
            <div className={`inline-flex items-center gap-1.5 mt-2 px-2.5 py-1 rounded-full ${st.borderColor} border bg-black/20`}>
              <span className={`w-1.5 h-1.5 rounded-full ${st.color} ${status === 'active' ? 'animate-pulse' : ''}`} />
              <span className={`${st.textColor} text-[10px] font-mono font-semibold uppercase tracking-wider`}>{st.label}</span>
            </div>
          </div>
        </div>

        {/* Description */}
        <p className="text-qa-muted text-sm leading-relaxed flex-1 relative z-10">
          {description}
        </p>

        {/* Tags */}
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2 relative z-10">
            {tags.map((tag, i) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-lg text-[11px] font-mono font-medium bg-qa-bg border border-qa-panel-border text-qa-muted group-hover:border-emerald-500/30 group-hover:text-emerald-400/80 transition-all duration-300"
                style={{ transitionDelay: `${i * 30}ms` }}
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Project Image */}
        {image && (
          <div 
            className="mt-2 rounded-xl overflow-hidden border border-emerald-500/20 w-full relative group/img cursor-pointer flex-shrink-0 z-20"
            onClick={(e) => {
              e.stopPropagation();
              onImageClick?.(image);
            }}
          >
            <img 
              src={image} 
              alt={title} 
              className="w-full aspect-video object-cover opacity-90 group-hover/img:opacity-100 transition-all duration-500 group-hover/img:scale-110"
            />
            <div className="absolute inset-0 bg-emerald-900/60 opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <ZoomIn className="w-8 h-8 text-emerald-400 drop-shadow-lg" />
            </div>
          </div>
        )}

        {/* Separator line */}
        <div className="w-full h-px bg-qa-panel-border group-hover:bg-gradient-to-r group-hover:from-transparent group-hover:via-emerald-500/50 group-hover:to-transparent transition-all duration-500" />

        {/* Action Links */}
        <div className="flex items-center gap-3 relative z-10">
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold hover:bg-emerald-500/20 hover:border-emerald-500/50 hover:shadow-[0_0_20px_rgba(16,185,129,0.2)] transition-all duration-300 hover:-translate-y-0.5"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              Live Demo
            </a>
          )}
          {repoUrl && (
            <a
              href={repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-qa-panel-border text-qa-muted text-xs font-semibold hover:text-qa-light hover:border-gray-500/50 hover:bg-white/10 transition-all duration-300 hover:-translate-y-0.5"
            >
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
              </svg>
              Source Code
            </a>
          )}
          {!liveUrl && !repoUrl && (
            <span className="text-qa-muted text-xs font-mono italic">Link belum tersedia</span>
          )}
        </div>
      </div>
    </article>
  )
}
