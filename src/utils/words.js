const LETTERS_ONLY = /^\p{L}+$/u

export function normalizeWord(word) {
  return word.trim().toLowerCase().normalize('NFC')
}

function toComparable(word) {
  return normalizeWord(word)
    .normalize('NFD')
    .replace(/n\u0303/g, 'ñ')
    .replace(/[\u0300-\u036f]/g, '')
}

function getLastLetter(word) {
  return toComparable(word).slice(-1)
}

function isChained(previousWord, word) {
  if (!previousWord) return true
  return toComparable(word).startsWith(getLastLetter(previousWord))
}

function isRepeated(chain, word) {
  const comparable = toComparable(word)
  return chain.some((usedWord) => toComparable(usedWord) === comparable)
}

export function getRuleError(chain, word) {
  if (!LETTERS_ONLY.test(word)) return 'notFound'
  if (isRepeated(chain, word)) return 'repeated'
  if (!isChained(chain.at(-1), word)) return 'notChained'
  return null
}

function getWordScore(word) {
  return [...normalizeWord(word)].length
}

export function getChainScore(chain) {
  return chain.reduce((total, word) => total + getWordScore(word), 0)
}
