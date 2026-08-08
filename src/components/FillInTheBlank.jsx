import { useState } from 'react'

export default function FillInTheBlank({ item, onAnswer }) {
  const [value, setValue] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [attempts, setAttempts] = useState(0)

  function handleSubmit() {
    if (!value.trim() || submitted) return
    const correct = value.trim() === item.answer.trim()
    if (!correct && attempts === 0) {
      setAttempts(1)
      return
    }
    setSubmitted(true)
    onAnswer(correct)
  }

  const showHint = attempts > 0 && !submitted

  return (
    <div>
      <p className="text-base font-medium text-zinc-800 mb-4 leading-snug">{item.prompt}</p>
      <input
        type="text"
        lang="ko"
        inputMode="text"
        value={value}
        onChange={e => setValue(e.target.value)}
        onKeyDown={e => e.key === 'Enter' && handleSubmit()}
        disabled={submitted}
        placeholder="Type your answer..."
        className="w-full border-2 border-zinc-200 rounded-xl px-4 py-3 text-xl korean text-zinc-900 focus:outline-none focus:border-sky-400 disabled:bg-zinc-50 disabled:text-zinc-500"
      />
      {showHint && item.hint && (
        <p className="text-sm text-amber-700 mt-2">Hint: {item.hint}</p>
      )}
      {!submitted && (
        <button
          onClick={handleSubmit}
          disabled={!value.trim()}
          className="mt-3 w-full tap-target bg-sky-500 text-white font-semibold rounded-xl hover:bg-sky-600 active:bg-sky-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          {attempts > 0 ? 'Submit final answer' : 'Check'}
        </button>
      )}
      {submitted && (
        <div className={`mt-4 p-3 rounded-xl text-sm leading-relaxed ${value.trim() === item.answer.trim() ? 'bg-emerald-50 text-emerald-800' : 'bg-red-50 text-red-800'}`}>
          {value.trim() !== item.answer.trim() && (
            <div className="mb-1">
              Correct answer: <span className="korean font-bold">{item.answer}</span>
            </div>
          )}
          <span className="font-semibold">{value.trim() === item.answer.trim() ? '✓ Correct! ' : '✗ '}</span>
          {item.explanation}
        </div>
      )}
    </div>
  )
}
