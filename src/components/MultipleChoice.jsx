import { useMemo, useState } from 'react'

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export default function MultipleChoice({ item, onAnswer }) {
  const options = useMemo(() => shuffle(item.options), [item.id])
  const [selected, setSelected] = useState(null)

  function handleSelect(opt) {
    if (selected) return
    setSelected(opt)
    onAnswer(opt === item.answer)
  }

  return (
    <div>
      <p className="text-base font-medium text-zinc-800 mb-4 leading-snug">{item.prompt}</p>
      <div className="space-y-3">
        {options.map(opt => {
          let style = 'border-zinc-200 bg-white text-zinc-800'
          if (selected) {
            if (opt === item.answer) style = 'border-emerald-400 bg-emerald-50 text-emerald-900'
            else if (opt === selected) style = 'border-red-400 bg-red-50 text-red-900'
            else style = 'border-zinc-100 bg-zinc-50 text-zinc-400'
          }
          return (
            <button
              key={opt}
              onClick={() => handleSelect(opt)}
              className={`w-full text-left tap-target border-2 rounded-xl korean transition-colors ${style}`}
            >
              {opt}
            </button>
          )
        })}
      </div>
      {selected && (
        <div className={`mt-4 p-3 rounded-xl text-sm leading-relaxed ${selected === item.answer ? 'bg-emerald-50 text-emerald-800' : 'bg-red-50 text-red-800'}`}>
          <span className="font-semibold">{selected === item.answer ? '✓ Correct! ' : '✗ Not quite. '}</span>
          {item.explanation}
        </div>
      )}
    </div>
  )
}
