import { useEffect, useState } from 'react'
import Button from '../../components/Button/Button.jsx'
import Feedback from '../../components/Feedback/Feedback.jsx'
import Input from '../../components/Input/Input.jsx'
import Loader from '../../components/Loader/Loader.jsx'
import Timer from '../../components/Timer/Timer.jsx'
import WordChain from '../../components/WordChain/WordChain.jsx'
import { isApiConfigured } from '../../services/api.js'
import { validateWord } from '../../services/wordService.js'
import { ERROR_MESSAGES, getErrorMessage } from '../../utils/errors.js'
import { getChainScore, getRuleError, normalizeWord } from '../../utils/words.js'
import './GamePage.css'

const TURN_MS = 15000
const TICK_MS = 100

function GamePage({ onFinish }) {
  const [chain, setChain] = useState([])
  const [input, setInput] = useState('')
  const [deadline, setDeadline] = useState(null)
  const [now, setNow] = useState(0)
  const [isValidating, setIsValidating] = useState(false)
  const [feedback, setFeedback] = useState(null)

  const score = getChainScore(chain)
  const remainingMs = deadline === null ? TURN_MS : Math.max(0, deadline - now)
  const isTimeUp = deadline !== null && remainingMs === 0
  const isOver = isTimeUp && !isValidating

  useEffect(() => {
    if (deadline === null || isTimeUp) return
    const intervalId = setInterval(() => setNow(Date.now()), TICK_MS)
    return () => clearInterval(intervalId)
  }, [deadline, isTimeUp])

  useEffect(() => {
    if (isOver) onFinish({ words: chain.length, score })
  }, [isOver, chain, score, onFinish])

  const restartTurn = () => {
    const start = Date.now()
    setNow(start)
    setDeadline(start + TURN_MS)
  }

  const rejectWord = (word, reason) => {
    setFeedback({ struckWord: word, message: ERROR_MESSAGES[reason] })
    setInput('')
  }

  const submitWord = async (word) => {
    setFeedback(null)
    const ruleError = getRuleError(chain, word)
    if (ruleError) {
      rejectWord(word, ruleError)
      return
    }
    if (!isApiConfigured) {
      setFeedback({ message: ERROR_MESSAGES.notConfigured })
      return
    }

    setIsValidating(true)
    try {
      const exists = await validateWord(word)
      if (!exists) {
        rejectWord(word, 'notFound')
        return
      }
      setChain((previous) => [...previous, word])
      setInput('')
      restartTurn()
    } catch (error) {
      setFeedback({ message: getErrorMessage(error), retryWord: word })
    } finally {
      setIsValidating(false)
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const word = normalizeWord(input)
    if (!word || isTimeUp || isValidating) return
    submitWord(word)
  }

  const canRetry = feedback?.retryWord && !isTimeUp

  return (
    <section className="game-page">
      <div className="game-page__hud">
        <p className="game-page__bounty number-font" aria-label={`Recompensa: ${score} berries`}>
          ฿ {score}
        </p>
        <Timer remainingMs={remainingMs} totalMs={TURN_MS} />
      </div>
      <div className="game-page__board pixel-scrollbar">
        <div className="game-page__log">
          <WordChain words={chain} />
          <div className="game-page__status" aria-live="polite">
            {isValidating && <Loader label="Validando" />}
            {feedback && (
              <Feedback
                struckWord={feedback.struckWord}
                message={feedback.message}
                onRetry={canRetry ? () => submitWord(feedback.retryWord) : undefined}
              />
            )}
          </div>
        </div>
      </div>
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
          readOnly={isValidating}
          autoFocus
        />
        <Button
          type="submit"
          disabled={isTimeUp || isValidating}
          onMouseDown={(event) => event.preventDefault()}
        >
          Tallar
        </Button>
      </form>
    </section>
  )
}

export default GamePage
