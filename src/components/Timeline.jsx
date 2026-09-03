import { useEffect, useRef, useState } from 'react'
import { X, ZoomIn, ExternalLink } from 'lucide-react'
import StatusBadge from './StatusBadge'

/**
 * Timeline — vertical experience/education timeline
 * items: Array<{ year, title, company, location, description, tags, badge, current }>
 */
export default function Timeline({ items = [] }) {
  const itemRefs = useRef([])
  // selectedImage: { src: string, link?: string } | null
  const [selectedImage, setSelectedImage] = useState(null)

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

  // ESC key to close modal + toggle body class to hide navbar
  useEffect(() => {
    if (selectedImage) {
      document.body.classList.add('modal-open')
    } else {
      document.body.classList.remove('modal-open')
    }
    const handleKey = (e) => {
      if (e.key === 'Escape') setSelectedImage(null)
    }
    window.addEventListener('keydown', handleKey)
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.classList.remove('modal-open')
    }
  }, [selectedImage])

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
                <div className={`w-3 h-3 rounded-full border-2 ${item.current ? 'bg-primary-400 border-primary-300 shadow-lg shadow-primary-500/50' : 'bg-qa-border border-qa-panel-border'}`} />
                {item.current && (
                  <div className="absolute w-5 h-5 rounded-full border border-primary-400/50 animate-ping" />
                )}
              </div>

              {/* Year (desktop) */}
              <div className={`hidden md:flex w-1/2 ${isRight ? 'justify-end pr-10' : 'justify-start pl-10'} items-start pt-1`}>
                <span className="font-mono text-sm text-qa-muted font-semibold tracking-wider group-hover:text-emerald-400 group-hover:scale-110 transition-all duration-300 ease-out origin-right">
                  {item.year}
                </span>
              </div>

              {/* Card */}
              <div className={`md:w-1/2 ${isRight ? 'md:pl-10' : 'md:pr-10'}`}>
                <div className="bg-qa-panel border border-qa-panel-border rounded-2xl p-6 bg-gradient-to-br from-qa-panel to-qa-bg hover:from-qa-card hover:to-qa-panel hover:-translate-y-[5px] hover:shadow-[0_12px_40px_-12px_rgba(16,185,129,0.4)] hover:border-emerald-500/50 transition-all duration-300 ease-out group relative">
                  {/* Year (mobile) */}
                  <span className="md:hidden font-mono text-xs text-qa-muted font-semibold tracking-wider block mb-2 group-hover:text-emerald-400 group-hover:scale-105 transition-all duration-300 ease-out origin-left">
                    {item.year}
                  </span>

                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div>
                      <h3 className="text-qa-light font-bold text-base leading-tight">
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
                    <p className="text-qa-muted text-xs flex items-center gap-1 mb-3">
                      <svg className="w-3 h-3 group-hover:scale-110 group-hover:text-emerald-400 transition-all duration-300 ease-out" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      {item.location}
                    </p>
                  )}

                  {item.description && (
                    <p className="text-qa-muted text-sm leading-relaxed mb-3">
                      {item.description}
                    </p>
                  )}

                  {item.tags && item.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {item.tags.map(tag => (
                        <span key={tag} className="tag-primary text-xs">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Gallery: multiple zoomable images with Instagram links */}
                  {item.gallery && item.gallery.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-3">
                      {item.gallery.map((img, gIdx) => (
                        <div key={gIdx} className="relative group/gal flex-1 min-w-[140px] max-w-[200px]">
                          <div
                            className="rounded-xl overflow-hidden border border-emerald-500/20 cursor-pointer"
                            onClick={() => setSelectedImage({ src: img.src, link: img.link })}
                          >
                            <img
                              src={img.src}
                              alt={`Foto ${gIdx + 1}`}
                              className="w-full h-auto object-cover opacity-90 group-hover/gal:opacity-100 transition-all duration-500 group-hover/gal:scale-110"
                            />
                            <div className="absolute inset-0 bg-emerald-900/60 opacity-0 group-hover/gal:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                              <ZoomIn className="w-7 h-7 text-emerald-400 drop-shadow-lg" />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                  
                  {item.certificate && (
                    <div 
                      className="mt-4 rounded-xl overflow-hidden border border-emerald-500/20 max-w-sm relative group/cert cursor-pointer"
                      onClick={() => setSelectedImage({ src: item.certificate, link: null })}
                    >
                      <img 
                        src={item.certificate} 
                        alt={`Sertifikat ${item.title}`} 
                        className="w-full h-auto object-cover opacity-90 group-hover/cert:opacity-100 transition-all duration-500 group-hover/cert:scale-110"
                      />
                      <div className="absolute inset-0 bg-emerald-900/60 opacity-0 group-hover/cert:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <ZoomIn className="w-8 h-8 text-emerald-400 drop-shadow-lg" />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Zoom Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-300"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-5xl w-full max-h-[90vh] flex flex-col items-center justify-center gap-4">
            {/* Close button */}
            <button 
              className="absolute -top-12 right-0 md:-right-12 p-2 bg-qa-panel border border-qa-panel-border rounded-full text-qa-muted hover:text-emerald-400 hover:border-emerald-500/50 transition-colors z-[110]"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImage(null);
              }}
            >
              <X className="w-6 h-6" />
            </button>

            {/* ESC hint */}
            <span className="absolute -top-12 left-0 text-xs font-mono text-qa-muted/60 hidden md:block">
              Tekan <kbd className="px-1.5 py-0.5 rounded bg-qa-panel border border-qa-panel-border text-qa-muted font-mono text-xs">ESC</kbd> untuk tutup
            </span>

            <img 
              src={selectedImage.src} 
              alt="Fullscreen" 
              className="w-auto h-auto max-w-full max-h-[80vh] object-contain rounded-xl shadow-[0_0_50px_rgba(16,185,129,0.3)] border border-emerald-500/30 animate-in zoom-in-95 duration-300"
              onClick={(e) => e.stopPropagation()}
            />

            {/* Instagram link button inside modal */}
            {selectedImage.link && (
              <a
                href={selectedImage.link}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 text-white text-sm font-semibold shadow-lg hover:opacity-90 hover:scale-105 transition-all duration-200"
                onClick={(e) => e.stopPropagation()}
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
                Lihat di Instagram
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
