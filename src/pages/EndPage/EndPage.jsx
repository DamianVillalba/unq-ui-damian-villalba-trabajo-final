import Button from '../../components/Button/Button.jsx'
import Leaderboard from '../../components/Leaderboard/Leaderboard.jsx'
import WantedPoster from '../../components/WantedPoster/WantedPoster.jsx'
import './EndPage.css'

function EndPage({
  playerName,
  words,
  score,
  leaderboard,
  leaderboardPosition,
  isPersonalBest,
  onPlayAgain,
}) {
  const wordsLabel = words === 1 ? 'palabra encadenada' : 'palabras encadenadas'

  return (
    <section className="end-page">
      <h1 className="end-page__title">Ronda terminada</h1>
      <p className="end-page__subtitle">El Gobierno Mundial actualizó tu recompensa.</p>
      <div className="end-page__body">
        <WantedPoster className="end-page__poster">
          <p className="end-page__name">{playerName}</p>
          <p className="end-page__bounty number-font">฿ {score}</p>
          <p>
            <span className="number-font">{words}</span> {wordsLabel}
          </p>
          {isPersonalBest && <p className="end-page__best">Mejor marca personal</p>}
        </WantedPoster>
        <div className="end-page__side">
          <Button onClick={onPlayAgain}>Jugar de nuevo</Button>
          <Leaderboard entries={leaderboard} currentPosition={leaderboardPosition} />
        </div>
      </div>
    </section>
  )
}

export default EndPage
