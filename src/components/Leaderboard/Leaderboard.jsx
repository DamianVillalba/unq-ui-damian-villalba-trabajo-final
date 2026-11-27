import './Leaderboard.css'

function Leaderboard({ entries, currentDate }) {
  return (
    <section className="leaderboard" aria-labelledby="leaderboard-title">
      <h2 id="leaderboard-title" className="leaderboard__title">
        Top 10
      </h2>
      <ol className="leaderboard__list">
        {entries.map((entry, index) => (
          <li
            key={entry.date}
            className={`leaderboard__row ${entry.date === currentDate ? 'leaderboard__row--current' : ''}`}
          >
            <span className="leaderboard__name">
              {index + 1}. {entry.name}
            </span>
            <span>฿ {entry.score}</span>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default Leaderboard
