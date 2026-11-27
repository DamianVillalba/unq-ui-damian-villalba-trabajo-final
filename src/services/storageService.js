const LEADERBOARD_KEY = 'leaderboard'
const PERSONAL_BESTS_KEY = 'personalBests'
const LAST_PLAYER_KEY = 'lastPlayer'
const LEADERBOARD_SIZE = 10

function readJson(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback
  } catch {
    return fallback
  }
}

function writeJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

export function getLastPlayerName() {
  return localStorage.getItem(LAST_PLAYER_KEY) ?? ''
}

export function saveLastPlayerName(name) {
  localStorage.setItem(LAST_PLAYER_KEY, name)
}

export function saveToLeaderboard(entry) {
  const leaderboard = [...readJson(LEADERBOARD_KEY, []), entry]
    .sort((a, b) => b.score - a.score || a.date - b.date)
    .slice(0, LEADERBOARD_SIZE)
  writeJson(LEADERBOARD_KEY, leaderboard)
  return leaderboard
}

export function savePersonalBest(name, score) {
  const personalBests = readJson(PERSONAL_BESTS_KEY, {})
  const isPersonalBest = score > (personalBests[name] ?? 0)
  if (isPersonalBest) writeJson(PERSONAL_BESTS_KEY, { ...personalBests, [name]: score })
  return isPersonalBest
}
