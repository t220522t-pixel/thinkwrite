import { useState, useEffect } from 'react'

const STORAGE_KEY = 'thinkwrite_data'

const defaultData = {
  plan: 'free',           // 'free' | 'premium'
  sessions: [],           // completed sessions
  streak: 0,              // current week streak
  lastSessionWeek: null,  // ISO week string of last session
  badges: [],             // earned badge ids
  nextSeed: null,         // seed question from last session
  unlockedTypes: ['prep'], // type ids user has enabled
}

function getWeekKey(date = new Date()) {
  const d = new Date(date)
  d.setHours(0, 0, 0, 0)
  d.setDate(d.getDate() - d.getDay() + 1)
  return d.toISOString().slice(0, 10)
}

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? { ...defaultData, ...JSON.parse(raw) } : { ...defaultData }
  } catch {
    return { ...defaultData }
  }
}

function save(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

export function useStore() {
  const [data, setData] = useState(load)

  useEffect(() => {
    save(data)
  }, [data])

  function update(patch) {
    setData(prev => ({ ...prev, ...patch }))
  }

  function addSession(session) {
    const week = getWeekKey()
    const prevWeek = getWeekKey(new Date(Date.now() - 7 * 24 * 60 * 60 * 1000))

    let newStreak = data.streak
    if (data.lastSessionWeek === prevWeek || data.lastSessionWeek === week) {
      if (data.lastSessionWeek !== week) newStreak += 1
    } else if (data.lastSessionWeek === null) {
      newStreak = 1
    } else {
      // gap — keep streak for 1 grace week
      if (data.streak > 0) newStreak = data.streak
      else newStreak = 1
    }

    // check new badges
    const newBadges = [...data.badges]
    const earned = []

    if (!newBadges.includes('first') && data.sessions.length === 0) {
      newBadges.push('first'); earned.push('first')
    }
    if (!newBadges.includes('streak3') && newStreak >= 3) {
      newBadges.push('streak3'); earned.push('streak3')
    }
    if (!newBadges.includes('streak8') && newStreak >= 8) {
      newBadges.push('streak8'); earned.push('streak8')
    }
    if (!newBadges.includes('no_hint') && session.skippedSocratic) {
      newBadges.push('no_hint'); earned.push('no_hint')
    }
    if (!newBadges.includes('all_types')) {
      const used = new Set([...data.sessions.map(s => s.type), session.type])
      if (['prep', '5w1h', 'compare', 'summary', 'question'].every(t => used.has(t))) {
        newBadges.push('all_types'); earned.push('all_types')
      }
    }

    setData(prev => ({
      ...prev,
      sessions: [session, ...prev.sessions],
      streak: newStreak,
      lastSessionWeek: week,
      badges: newBadges,
      nextSeed: session.seed || null,
    }))

    return earned
  }

  function setPlan(plan) {
    update({ plan })
  }

  function unlockType(typeId) {
    if (!data.unlockedTypes.includes(typeId)) {
      update({ unlockedTypes: [...data.unlockedTypes, typeId] })
    }
  }

  const currentWeek = getWeekKey()
  const wroteThisWeek = data.lastSessionWeek === currentWeek

  return { data, update, addSession, setPlan, unlockType, wroteThisWeek }
}
