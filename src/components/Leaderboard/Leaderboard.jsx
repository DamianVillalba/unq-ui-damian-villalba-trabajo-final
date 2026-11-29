import './Leaderboard.css'

function Leaderboard({ entries, currentPosition }) {
  return (
    <section className="leaderboard" aria-labelledby="leaderboard-title">
      <div className="leaderboard__header">
        <h2 id="leaderboard-title" className="leaderboard__title">
          Top 10
        </h2>
        {currentPosition >= 0 && (
          <p className="leaderboard__result">
            ¡Quedaste top{' '}
            <span className="leaderboard__rank number-font">{currentPosition + 1}</span>!
          </p>
        )}
      </div>
      <ol className="leaderboard__list pixel-scrollbar">
        {entries.map((entry, index) => (
          <li
            key={index}
            className={`leaderboard__row ${
              index === currentPosition ? 'leaderboard__row--current' : ''
            }`}
          >
            <span className="leaderboard__name">
              <span className="number-font">{index + 1}.</span> {entry.name}
            </span>
            <span className="leaderboard__score number-font">฿ {entry.score}</span>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default Leaderboard
