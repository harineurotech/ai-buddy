import { useEffect, useMemo, useState } from 'react'

const STORAGE_KEY = 'ai-buddy-storage'

const defaultStorage = {
  settings: {
    childName: '',
    language: 'en',
    audioEnabled: true,
  },
  progress: {
    world1: { completed: false, starsEarned: 0, activities: [false, false, false] },
    world2: { completed: false, starsEarned: 0, activities: [false, false, false] },
    world3: { completed: false, starsEarned: 0, activities: [false, false, false] },
    world4: { completed: false, starsEarned: 0, activities: [false, false, false] },
    world5: { completed: false, starsEarned: 0, activities: [false, false, false] },
    world6: { completed: false, starsEarned: 0, activities: [false, false, false] },
  },
  buddy: {
    buddyLevel: 0,
    stampsCollected: [],
    firstVisit: '',
  },
}

function readStorage() {
  if (typeof window === 'undefined') {
    return defaultStorage
  }

  const storedValue = window.localStorage.getItem(STORAGE_KEY)
  if (!storedValue) {
    return defaultStorage
  }

  try {
    const parsed = JSON.parse(storedValue)
    return {
      ...defaultStorage,
      ...parsed,
      settings: {
        ...defaultStorage.settings,
        ...parsed.settings,
      },
      progress: {
        ...defaultStorage.progress,
        ...parsed.progress,
      },
      buddy: {
        ...defaultStorage.buddy,
        ...parsed.buddy,
      },
    }
  } catch {
    return defaultStorage
  }
}

export function useAppStorage() {
  const [storage, setStorage] = useState(readStorage)

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(storage))
  }, [storage])

  const helpers = useMemo(
    () => ({
      setChildName(name) {
        setStorage((current) => ({
          ...current,
          settings: {
            ...current.settings,
            childName: name,
          },
          buddy: {
            ...current.buddy,
            firstVisit: current.buddy.firstVisit || new Date().toISOString().slice(0, 10),
          },
        }))
      },
      setActivityComplete(worldId, activityIndex) {
        setStorage((current) => {
          const world = current.progress[worldId]
          if (!world) {
            return current
          }

          const activities = [...world.activities]
          activities[activityIndex] = true
          const completed = activities.every(Boolean)
          const nextProgress = {
            ...current.progress,
            [worldId]: {
              ...world,
              activities,
              completed,
              starsEarned: activities.filter(Boolean).length,
            },
          }
          const completedWorldIds = Object.entries(nextProgress)
            .filter(([, value]) => value.completed)
            .map(([key]) => key)

          return {
            ...current,
            progress: nextProgress,
            buddy: {
              ...current.buddy,
              buddyLevel: completedWorldIds.length,
              stampsCollected: completedWorldIds,
              firstVisit: current.buddy.firstVisit || new Date().toISOString().slice(0, 10),
            },
          }
        })
      },
    }),
    [],
  )

  return {
    storage,
    setStorage,
    ...helpers,
  }
}
