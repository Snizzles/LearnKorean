import { Link } from 'react-router-dom'
import ProgressBadge from './ProgressBadge.jsx'

export default function ChapterCard({ chapter, status, index }) {
  const borderColor =
    status === 'complete'
      ? 'border-emerald-300'
      : status === 'in-progress'
      ? 'border-amber-300'
      : 'border-zinc-200'

  return (
    <Link
      to={`/chapter/${chapter.id}`}
      className={`block bg-white rounded-2xl border-2 ${borderColor} p-4 shadow-sm active:scale-95 transition-transform duration-100`}
    >
      <div className="flex items-start justify-between gap-2 mb-3">
        <span className="text-4xl korean leading-none">{chapter.icon}</span>
        <ProgressBadge status={status} />
      </div>
      <div className="text-xs font-medium text-zinc-400 mb-0.5">
        Chapter {index + 1} · {chapter.estimatedMinutes} min
      </div>
      <div className="font-semibold text-zinc-900 leading-tight">{chapter.title}</div>
      <div className="text-xs text-zinc-500 korean mt-0.5">{chapter.koreanTitle}</div>
      <div className="text-xs text-zinc-400 mt-2 leading-snug">{chapter.description}</div>
    </Link>
  )
}
