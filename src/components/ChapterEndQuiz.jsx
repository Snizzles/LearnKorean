import { useState } from 'react'
import QuizBlock from './QuizBlock.jsx'

const PASS_THRESHOLD = 0.7

export default function ChapterEndQuiz({ section, chapterId, onPass, onSaveScore }) {
  const [attempt, setAttempt] = useState(0)
  const [lastResult, setLastResult] = useState(null)

  function handleComplete(score, total) {
    const passed = score / total >= PASS_THRESHOLD
    onSaveScore(chapterId, section.id, score, total)
    setLastResult({ score, total, passed })
    if (passed) onPass(chapterId)
  }

  const pct = lastResult ? Math.round((lastResult.score / lastResult.total) * 100) : null

  return (
    <div>
      <div className="bg-zinc-900 text-white rounded-2xl px-5 py-3 mb-4 flex items-center justify-between">
        <span className="font-bold text-base">{section.label}</span>
        <span className="text-xs text-zinc-400">Final chapter quiz</span>
      </div>

      {lastResult ? (
        <div className={`rounded-2xl p-5 mb-4 ${lastResult.passed ? 'bg-emerald-50 border-2 border-emerald-200' : 'bg-red-50 border-2 border-red-200'}`}>
          <div className="text-2xl font-bold mb-1">{lastResult.passed ? '🎉 Chapter complete!' : 'Keep going!'}</div>
          <div className="text-lg font-semibold text-zinc-800 mb-1">
            {lastResult.score}/{lastResult.total} — {pct}%
          </div>
          <div className="text-sm text-zinc-600 mb-3">
            {lastResult.passed
              ? 'Great work! This chapter is marked complete.'
              : `You need ${Math.ceil(PASS_THRESHOLD * 100)}% to pass. Review the lessons and try again.`}
          </div>
          {!lastResult.passed && (
            <button
              onClick={() => { setLastResult(null); setAttempt(a => a + 1) }}
              className="w-full tap-target bg-zinc-900 text-white font-semibold rounded-xl hover:bg-zinc-700 transition-colors"
            >
              Try again
            </button>
          )}
        </div>
      ) : (
        <QuizBlock
          key={attempt}
          section={section}
          onComplete={handleComplete}
        />
      )}
    </div>
  )
}
