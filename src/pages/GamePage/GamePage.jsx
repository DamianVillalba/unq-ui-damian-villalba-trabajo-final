import { useEffect, useState } from 'react'
import Button from '../../components/Button/Button.jsx'
import Input from '../../components/Input/Input.jsx'
import Timer from '../../components/Timer/Timer.jsx'
import WordChain from '../../components/WordChain/WordChain.jsx'
import { validateWord } from '../../services/wordService.js'
import { getChainScore, isChained, isRepeated, normalizeWord } from '../../utils/words.js'
import './GamePage.css'

const TURN_MS = 15000
const TICK_MS = 100

function GamePage() {
  const [chain, setChain] = useState([])
  const [input, setInput] = useState('')
  const [deadline, setDeadline] = useState(null)
  const [now, setNow] = useState(0)

  const score = getChainScore(chain)
  const remainingMs = deadline === null ? TURN_MS : Math.max(0, deadline - now)
  const isTimeUp = deadline !== null && remainingMs === 0

  useEffect(() => {
    if (deadline === null || isTimeUp) return
    const intervalId = setInterval(() => setNow(Date.now()), TICK_MS)
    return () => clearInterval(intervalId)
  }, [deadline, isTimeUp])

  const restartTurn = () => {
    const start = Date.now()
    setNow(start)
    setDeadline(start + TURN_MS)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const word = normalizeWord(input)
    if (!word || isTimeUp) return
    if (isRepeated(chain, word)) return
    if (chain.length > 0 && !isChained(chain.at(-1), word)) return

    try {
      const exists = await validateWord(word)
      if (!exists) return
      setChain((previous) => [...previous, word])
      setInput('')
      restartTurn()
    } catch {
      return
    }
  }

  return (
    <section className="game-page">
      <div className="game-page__hud">
        <p className="game-page__bounty" aria-label={`Recompensa: ${score} berries`}>
          ฿ {score}
        </p>
        <Timer remainingMs={remainingMs} totalMs={TURN_MS} />
      </div>
      <WordChain words={chain} />
      <form className="game-page__form" onSubmit={handleSubmit}>
        <Input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Escribí tu palabra"
          aria-label="Palabra"
          autoComplete="off"
          autoCapitalize="off"
          spellCheck="false"
          enterKeyHint="send"
          disabled={isTimeUp}
        />
        <Button type="submit" disabled={isTimeUp}>
          Tallar
        </Button>
      </form>
    </section>
  )
}

export default GamePage
