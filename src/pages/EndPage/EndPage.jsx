import Button from '../../components/Button/Button.jsx'
import WantedPoster from '../../components/WantedPoster/WantedPoster.jsx'
import './EndPage.css'

function EndPage({ playerName, words, score, onPlayAgain }) {
  const wordsLabel = words === 1 ? 'palabra encadenada' : 'palabras encadenadas'

  return (
    <section className="end-page">
      <h1 className="end-page__title">Ronda terminada</h1>
      <p className="end-page__subtitle">El Gobierno Mundial actualizó tu recompensa.</p>
      <div className="end-page__body">
        <WantedPoster>
          <p className="end-page__name">{playerName}</p>
          <p className="end-page__bounty">฿ {score}</p>
          <p>
            {words} {wordsLabel}
          </p>
        </WantedPoster>
        <Button className="end-page__button" onClick={onPlayAgain} autoFocus>
          Jugar de nuevo
        </Button>
      </div>
    </section>
  )
}

export default EndPage
