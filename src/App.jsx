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

  const startGame = (name) => {
    saveLastPlayerName(name)
    setPlayerName(name)
  }

  const finishGame = ({ words, score }) => {
    const entry = { name: playerName, score }
    const leaderboard = saveToLeaderboard(entry)
    setResult({
      words,
      score,
      leaderboard,
      leaderboardPosition: leaderboard.indexOf(entry),
      isPersonalBest: savePersonalBest(playerName, score),
    })
  }

  const playAgain = () => setResult(null)

  const renderPage = () => {
    if (!playerName) return <StartPage onStart={startGame} />
    if (result) {
      return (
        <EndPage
          playerName={playerName}
          words={result.words}
          score={result.score}
          leaderboard={result.leaderboard}
          leaderboardPosition={result.leaderboardPosition}
          isPersonalBest={result.isPersonalBest}
          onPlayAgain={playAgain}
        />
      )
    }
    return <GamePage onFinish={finishGame} />
  }

  return (
    <div className="app">
      <BarScene />
      <main className="app__counter">{renderPage()}</main>
    </div>
  )
}

export default App
