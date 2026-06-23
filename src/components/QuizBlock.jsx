import { useState } from 'react'
import MultipleChoice from './MultipleChoice.jsx'
import FillInTheBlank from './FillInTheBlank.jsx'

export default function QuizBlock({ section, onComplete }) {
  const { quizItems, label } = section
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState([])
  const [answered, setAnswered] = useState(false)
  const [done, setDone] = useState(false)

  const current = quizItems[index]
  const score = answers.filter(Boolean).length

  function handleAnswer(correct) {
    setAnswers(prev => [...prev, correct])
    setAnswered(true)
  }

  function handleNext() {
    if (index + 1 >= quizItems.length) {
      setDone(true)
      const finalScore = answers.filter(Boolean).length + (answers.length < quizItems.length ? 0 : 0)
      onComplete(score, quizItems.length)
      return
    }
    setIndex(i => i + 1)
    setAnswered(false)
  }

  if (done) {
    const pct = Math.round((score / quizItems.length) * 100)
    return (
      <div className="bg-white border-2 border-zinc-100 rounded-2xl p-5 mb-6">
        <div className="text-lg font-bold text-zinc-900 mb-1">{label} — Done!</div>
        <div className="text-3xl font-bold text-sky-600 mb-1">{score}/{quizItems.length}</div>
        <div className="text-sm text-zinc-500">{pct}% correct</div>
      </div>
    )
  }

  return (
    <div className="bg-white border-2 border-sky-100 rounded-2xl p-5 mb-6">
      <div className="flex items-center justify-between mb-4">
        <div className="text-sm font-semibold text-sky-700">{label}</div>
        <div className="text-xs text-zinc-400">
          {index + 1} of {quizItems.length}
        </div>
      </div>

      <div className="w-full bg-zinc-100 rounded-full h-1.5 mb-5">
        <div
          className="bg-sky-400 h-1.5 rounded-full transition-all duration-300"
          style={{ width: `${(index / quizItems.length) * 100}%` }}
        />
      </div>

      {current.type === 'multiple-choice' && (
        <MultipleChoice key={current.id} item={current} onAnswer={handleAnswer} />
      )}
      {current.type === 'fill-in-the-blank' && (
        <FillInTheBlank key={current.id} item={current} onAnswer={handleAnswer} />
      )}

      {answered && (
        <button
          onClick={handleNext}
          className="mt-5 w-full tap-target bg-zinc-900 text-white font-semibold rounded-xl hover:bg-zinc-700 active:bg-zinc-800 transition-colors"
        >
          {index + 1 >= quizItems.length ? 'Finish' : 'Next question'}
        </button>
      )}
    </div>
  )
}
