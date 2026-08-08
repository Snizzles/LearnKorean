import { useParams, Link } from 'react-router-dom'
import { chapters } from '../data/chapters.js'
import { useProgress } from '../hooks/useProgress.js'
import LessonSection from '../components/LessonSection.jsx'
import QuizBlock from '../components/QuizBlock.jsx'
import ChapterEndQuiz from '../components/ChapterEndQuiz.jsx'

import ch01 from '../data/ch01-vowels.js'
import ch02 from '../data/ch02-consonants.js'
import ch03 from '../data/ch03-syllable-blocks.js'
import ch04 from '../data/ch04-numbers.js'
import ch05 from '../data/ch05-sentence-structure.js'
import ch06 from '../data/ch06-greetings.js'
import ch07 from '../data/ch07-verbs.js'
import ch08 from '../data/ch08-nouns-location.js'
import ch09 from '../data/ch09-adjectives.js'
import ch10 from '../data/ch10-questions.js'

const chapterData = { ch01, ch02, ch03, ch04, ch05, ch06, ch07, ch08, ch09, ch10 }

export default function Chapter() {
  const { chapterId } = useParams()
  const { markSectionComplete, saveQuizScore, markChapterComplete, progress } = useProgress()

  const meta = chapters.find(c => c.id === chapterId)
  const data = chapterData[chapterId]

  if (!meta || !data) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-zinc-500 mb-4">Chapter not found.</p>
          <Link to="/" className="text-sky-600 underline">Back to home</Link>
        </div>
      </div>
    )
  }

  const chapterProgress = progress[chapterId] || { completedSections: [], quizScores: {} }

  function isSectionComplete(sectionId) {
    return chapterProgress.completedSections?.includes(sectionId) || false
  }

  return (
    <div className="min-h-screen bg-zinc-50">
      <div className="sticky top-0 bg-white border-b border-zinc-200 z-10">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center gap-3">
          <Link to="/" className="text-zinc-500 hover:text-zinc-900 tap-target -ml-2 flex items-center" aria-label="Back">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 4l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
          <div>
            <div className="font-semibold text-zinc-900 text-sm leading-tight">{meta.title}</div>
            <div className="text-xs text-zinc-400 korean">{meta.koreanTitle}</div>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6">
        {data.sections.map(section => {
          if (section.type === 'lesson') {
            return (
              <LessonSection
                key={section.id}
                section={section}
                isComplete={isSectionComplete(section.id)}
                onComplete={() => markSectionComplete(chapterId, section.id)}
              />
            )
          }
          if (section.type === 'quiz' && section.isChapterEnd) {
            return (
              <ChapterEndQuiz
                key={section.id}
                section={section}
                chapterId={chapterId}
                onPass={markChapterComplete}
                onSaveScore={saveQuizScore}
              />
            )
          }
          if (section.type === 'quiz') {
            return (
              <QuizBlock
                key={section.id}
                section={section}
                onComplete={(score, total) => {
                  saveQuizScore(chapterId, section.id, score, total)
                  markSectionComplete(chapterId, section.id)
                }}
              />
            )
          }
          return null
        })}

        <div className="mt-8 pb-8">
          <Link to="/" className="block w-full tap-target bg-zinc-100 text-zinc-700 font-medium rounded-xl text-center hover:bg-zinc-200 transition-colors">
            ← Back to all chapters
          </Link>
        </div>
      </div>
    </div>
  )
}
