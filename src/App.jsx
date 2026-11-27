import { useState } from 'react'
import BarScene from './components/BarScene/BarScene.jsx'
import EndPage from './pages/EndPage/EndPage.jsx'
import GamePage from './pages/GamePage/GamePage.jsx'
import StartPage from './pages/StartPage/StartPage.jsx'
import {
  saveLastPlayerName,
  savePersonalBest,
  saveToLeaderboard,
} from './services/storageService.js'
import './App.css'

function App() {
  const [playerName, setPlayerName] = useState('')
  const [result, setResult] = useState(null)
  const [gameId, setGameId] = useState(0)

  const startGame = (name) => {
    saveLastPlayerName(name)
    setPlayerName(name)
  }

  const finishGame = ({ words, score }) => {
    const date = Date.now()
    setResult({
      words,
      score,
      date,
      leaderboard: saveToLeaderboard({ name: playerName, score, date }),
      isPersonalBest: savePersonalBest(playerName, score),
    })
  }

  const playAgain = () => {
    setResult(null)
    setGameId((id) => id + 1)
  }

  const renderPage = () => {
    if (!playerName) return <StartPage onStart={startGame} />
    if (result) {
      return (
        <EndPage
          playerName={playerName}
          words={result.words}
          score={result.score}
          date={result.date}
          leaderboard={result.leaderboard}
          isPersonalBest={result.isPersonalBest}
          onPlayAgain={playAgain}
        />
      )
    }
    return <GamePage key={gameId} onFinish={finishGame} />
  }

  return (
    <div className="app">
      <BarScene />
      <main className="app__counter">{renderPage()}</main>
    </div>
  )
}

export default App
