import MnemonicCard from './MnemonicCard.jsx'

function ProseBlock({ text }) {
  return <p className="text-base text-zinc-700 leading-relaxed my-3">{text}</p>
}

function TableBlock({ headers, rows }) {
  return (
    <div className="overflow-x-auto my-4 -mx-4 px-4">
      <table className="min-w-full text-sm border-collapse">
        <thead>
          <tr className="bg-zinc-100">
            {headers.map(h => (
              <th key={h} className="text-left px-3 py-2 font-semibold text-zinc-600 border border-zinc-200 whitespace-nowrap">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-zinc-50'}>
              {row.map((cell, j) => (
                <td key={j} className="px-3 py-2 border border-zinc-200 text-zinc-700 korean">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function ExampleBlock({ korean, romanization, english }) {
  return (
    <div className="bg-sky-50 border border-sky-200 rounded-xl p-4 my-4">
      <div className="korean text-2xl font-bold text-zinc-900 mb-1">{korean}</div>
      <div className="text-sm font-mono text-sky-700 mb-1">{romanization}</div>
      <div className="text-sm text-zinc-600">{english}</div>
    </div>
  )
}

export default function LessonSection({ section, onComplete, isComplete }) {
  return (
    <div className="mb-6">
      <h2 className="text-xl font-bold text-zinc-900 mb-4">{section.title}</h2>
      {section.content.map((block, i) => {
        if (block.type === 'prose') return <ProseBlock key={i} {...block} />
        if (block.type === 'mnemonic') return <MnemonicCard key={i} {...block} />
        if (block.type === 'table') return <TableBlock key={i} {...block} />
        if (block.type === 'example') return <ExampleBlock key={i} {...block} />
        return null
      })}
      {!isComplete && (
        <button
          onClick={onComplete}
          className="mt-4 w-full tap-target bg-sky-500 text-white font-semibold rounded-xl hover:bg-sky-600 active:bg-sky-700 transition-colors"
        >
          Got it — continue
        </button>
      )}
      {isComplete && (
        <div className="mt-4 flex items-center gap-2 text-emerald-600 text-sm font-medium">
          <span>✓</span> Section complete
        </div>
      )}
    </div>
  )
}
