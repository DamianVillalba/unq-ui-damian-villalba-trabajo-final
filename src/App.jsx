import { useState } from 'react'
import BarScene from './components/BarScene/BarScene.jsx'
import EndPage from './pages/EndPage/EndPage.jsx'
import GamePage from './pages/GamePage/GamePage.jsx'
import StartPage from './pages/StartPage/StartPage.jsx'
import './App.css'

function App() {
  const [playerName, setPlayerName] = useState('')
  const [result, setResult] = useState(null)
  const [gameId, setGameId] = useState(0)

  const playAgain = () => {
    setResult(null)
    setGameId((id) => id + 1)
  }

  const renderPage = () => {
    if (!playerName) return <StartPage onStart={setPlayerName} />
    if (result) {
      return (
        <EndPage
          playerName={playerName}
          words={result.words}
          score={result.score}
          onPlayAgain={playAgain}
        />
      )
    }
    return <GamePage key={gameId} onFinish={setResult} />
  }

  return (
    <div className="app">
      <BarScene />
      <main className="app__counter">{renderPage()}</main>
    </div>
  )
}

export default App
