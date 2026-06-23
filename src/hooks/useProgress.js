import { useState, useEffect } from 'react'

const STORAGE_KEY = 'learnkorean-progress'

function load() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
  } catch {
    return {}
  }
}

export function useProgress() {
  const [progress, setProgress] = useState(load)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
    } catch {
      // localStorage unavailable — progress won't persist
    }
  }, [progress])

  function getChapterStatus(chapterId) {
    return progress[chapterId]?.status || 'not-started'
  }

  function markSectionComplete(chapterId, sectionId) {
    setProgress(prev => {
      const chapter = prev[chapterId] || { status: 'not-started', completedSections: [], quizScores: {} }
      const completedSections = chapter.completedSections.includes(sectionId)
        ? chapter.completedSections
        : [...chapter.completedSections, sectionId]
      return {
        ...prev,
        [chapterId]: {
          ...chapter,
          status: chapter.status === 'not-started' ? 'in-progress' : chapter.status,
          completedSections,
          lastVisited: new Date().toISOString(),
        },
      }
    })
  }

  function saveQuizScore(chapterId, quizId, score, total) {
    setProgress(prev => {
      const chapter = prev[chapterId] || { status: 'not-started', completedSections: [], quizScores: {} }
      const prevScore = chapter.quizScores?.[quizId]
      return {
        ...prev,
        [chapterId]: {
          ...chapter,
          status: chapter.status === 'not-started' ? 'in-progress' : chapter.status,
          quizScores: {
            ...chapter.quizScores,
            [quizId]: {
              score,
              total,
              attempts: (prevScore?.attempts || 0) + 1,
            },
          },
          lastVisited: new Date().toISOString(),
        },
      }
    })
  }

  function markChapterComplete(chapterId) {
    setProgress(prev => ({
      ...prev,
      [chapterId]: {
        ...(prev[chapterId] || { completedSections: [], quizScores: {} }),
        status: 'complete',
        lastVisited: new Date().toISOString(),
      },
    }))
  }

  function resetChapter(chapterId) {
    setProgress(prev => {
      const next = { ...prev }
      delete next[chapterId]
      return next
    })
  }

  return {
    progress,
    getChapterStatus,
    markSectionComplete,
    saveQuizScore,
    markChapterComplete,
    resetChapter,
  }
}
