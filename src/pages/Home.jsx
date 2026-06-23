import { chapters } from '../data/chapters.js'
import { useProgress } from '../hooks/useProgress.js'
import ChapterCard from '../components/ChapterCard.jsx'

export default function Home() {
  const { getChapterStatus } = useProgress()

  const totalComplete = chapters.filter(ch => getChapterStatus(ch.id) === 'complete').length

  return (
    <div className="min-h-screen bg-zinc-50">
      <div className="max-w-2xl mx-auto px-4 pb-12">
        <div className="pt-10 pb-6">
          <h1 className="text-3xl font-bold text-zinc-900 korean">한국어 배우기</h1>
          <p className="text-lg text-zinc-500 mt-1">Learn Korean</p>
          {totalComplete > 0 && (
            <p className="text-sm text-emerald-600 mt-2 font-medium">
              {totalComplete} of {chapters.length} chapters complete
            </p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {chapters.map((chapter, i) => (
            <ChapterCard
              key={chapter.id}
              chapter={chapter}
              index={i}
              status={getChapterStatus(chapter.id)}
            />
          ))}
        </div>

        <p className="text-xs text-zinc-400 text-center mt-8 leading-relaxed">
          Focused on reading & writing · A2 level · Progress saved locally
        </p>
      </div>
    </div>
  )
}
