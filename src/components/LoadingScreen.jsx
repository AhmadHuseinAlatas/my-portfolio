import { useState, useEffect } from 'react'

/**
 * Terminal Test Runner Execution steps
 */
const TEST_LOGS = [
  { text: 'STARTING TEST SUITE: portfolio-verification-v1.0', type: 'info' },
  { text: '-> Executing Unit Tests: Quality Assurance Mindset... [PASSED]', type: 'pass' },
  { text: '-> Executing System Integration: Gunadarma Academic Spec... [PASSED]', type: 'pass' },
  { text: '-> Verifying Requirements & Project Management Workflow... [PASSED]', type: 'pass' },
  { text: 'BUILD SUCCESSFUL: 0 Errors, 0 Vulnerabilities, 100% Quality Score', type: 'success' },
]

export default function LoadingScreen({ onComplete }) {
  const [currentLineIndex, setCurrentLineIndex] = useState(0)
  const [progress, setProgress]                 = useState(0)

  useEffect(() => {
    // Progress bar ticker
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval)
          return 100
        }
        return prev + 2
      })
    }, 40)

    // Terminal log line stepper
    const logInterval = setInterval(() => {
      setCurrentLineIndex((prev) => {
        if (prev < TEST_LOGS.length - 1) {
          return prev + 1
        }
        clearInterval(logInterval)
        return prev
      })
    }, 450)

    return () => {
      clearInterval(progressInterval)
      clearInterval(logInterval)
    }
  }, [])

  // Trigger completion parent callback after progress hits 100%
  useEffect(() => {
    if (progress === 100) {
      const timer = setTimeout(() => {
        if (onComplete) onComplete()
      }, 500)
      return () => clearTimeout(timer)
    }
  }, [progress, onComplete])

  return (
    <div className="fixed inset-0 z-50 bg-qa-bg flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-qa-card border border-qa-border rounded-xl shadow-2xl overflow-hidden box-glow-pass">
        
        {/* Terminal Header Bar */}
        <div className="bg-qa-bg px-4 py-3 border-b border-qa-border flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
            <span className="text-xs font-mono text-qa-muted ml-2">bash - QA_Test_Runner.sh</span>
          </div>
          <span className="text-xs font-mono text-qa-pass flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-qa-pass animate-pulse" />
            STATUS: RUNNING
          </span>
        </div>

        {/* Terminal Body */}
        <div className="p-6 font-mono text-xs sm:text-sm space-y-3 min-h-[220px] bg-qa-bg/50">
          {TEST_LOGS.slice(0, currentLineIndex + 1).map((log, idx) => (
            <div key={idx} className="flex items-start gap-2 animate-fade-in">
              <span className="text-qa-muted select-none">$</span>
              <p
                className={
                  log.type === 'pass' || log.type === 'success'
                    ? 'text-qa-pass font-semibold'
                    : log.type === 'info'
                    ? 'text-qa-light'
                    : 'text-qa-muted'
                }
              >
                {log.text}
              </p>
            </div>
          ))}
          {progress < 100 && (
            <div className="flex items-center gap-1 text-qa-pass">
              <span>_</span>
              <span className="animate-terminal-blink">█</span>
            </div>
          )}
        </div>

        {/* Progress Execution Bar */}
        <div className="px-6 py-4 bg-qa-card border-t border-qa-border flex flex-col gap-2">
          <div className="flex justify-between items-center text-xs font-mono">
            <span className="text-qa-muted">Test Execution Coverage</span>
            <span className="text-qa-pass font-bold">{progress}%</span>
          </div>
          <div className="w-full h-2 bg-qa-bg rounded-full overflow-hidden border border-qa-border">
            <div
              className="h-full bg-qa-pass transition-all duration-150 ease-out rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
