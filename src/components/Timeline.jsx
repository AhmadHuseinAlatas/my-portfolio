import { useEffect, useRef } from 'react'
import StatusBadge from './StatusBadge'

/**
 * Timeline — vertical experience/education timeline
 * items: Array<{ year, title, company, location, description, tags, badge, current }>
 */
export default function Timeline({ items = [] }) {
  const itemRefs = useRef([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.2 }
    )
    itemRefs.current.forEach(ref => ref && observer.observe(ref))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary-500/60 via-accent-500/40 to-transparent -translate-x-1/2" />

      <div className="flex flex-col gap-12">
        {items.map((item, idx) => {
          const isRight = idx % 2 === 0
          return (
            <div
              key={idx}
              ref={el => (itemRefs.current[idx] = el)}
              className={`
                group animate-on-scroll relative flex flex-col md:flex-row gap-6
                ${isRight ? 'md:flex-row' : 'md:flex-row-reverse'}
                pl-14 md:pl-0
              `}
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              {/* Dot */}
              <div className="absolute left-[18px] md:left-1/2 top-3 w-5 h-5 -translate-x-1/2 flex items-center justify-center">
                <div className={`w-3 h-3 rounded-full border-2 ${item.current ? 'bg-primary-400 border-primary-300 shadow-lg shadow-primary-500/50' : 'bg-dark-600 border-dark-500'}`} />
                {item.current && (
                  <div className="absolute w-5 h-5 rounded-full border border-primary-400/50 animate-ping" />
                )}
              </div>

              {/* Year (desktop) */}
              <div className={`hidden md:flex w-1/2 ${isRight ? 'justify-end pr-10' : 'justify-start pl-10'} items-start pt-1`}>
                <span className="font-mono text-sm text-dark-400 font-semibold tracking-wider group-hover:text-emerald-400 group-hover:scale-110 transition-all duration-300 ease-out origin-right">
                  {item.year}
                </span>
              </div>

              {/* Card */}
              <div className={`md:w-1/2 ${isRight ? 'md:pl-10' : 'md:pr-10'}`}>
                <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-6 bg-gradient-to-br from-[#161b22] to-[#0d1117] hover:from-[#1f242c] hover:to-[#161b22] hover:-translate-y-[5px] hover:shadow-[0_12px_40px_-12px_rgba(16,185,129,0.4)] hover:border-emerald-500/50 transition-all duration-300 ease-out group relative">
                  {/* Year (mobile) */}
                  <span className="md:hidden font-mono text-xs text-dark-500 font-semibold tracking-wider block mb-2 group-hover:text-emerald-400 group-hover:scale-105 transition-all duration-300 ease-out origin-left">
                    {item.year}
                  </span>

                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div>
                      <h3 className="text-white font-bold text-base leading-tight">
                        {item.title}
                      </h3>
                      <p className="text-primary-400 text-sm font-medium mt-0.5">
                        {item.company}
                      </p>
                    </div>
                    {item.badge && (
                      <StatusBadge variant={item.badge} size="sm" />
                    )}
                  </div>

                  {item.location && (
                    <p className="text-dark-500 text-xs flex items-center gap-1 mb-3">
                      <svg className="w-3 h-3 group-hover:scale-110 group-hover:text-emerald-400 transition-all duration-300 ease-out" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      {item.location}
                    </p>
                  )}

                  {item.description && (
                    <p className="text-dark-400 text-sm leading-relaxed mb-3">
                      {item.description}
                    </p>
                  )}

                  {item.tags && item.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {item.tags.map(tag => (
                        <span key={tag} className="tag-primary text-xs">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
