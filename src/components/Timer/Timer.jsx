import './Timer.css'

const WARNING_SECONDS = 5

function Timer({ remainingMs, totalMs }) {
  const seconds = Math.ceil(remainingMs / 1000)
  const percent = (remainingMs / totalMs) * 100
  const isRunningOut = seconds <= WARNING_SECONDS

  return (
    <div className={`timer ${isRunningOut ? 'timer--running-out' : ''}`}>
      <span
        className="timer__time number-font"
        role="timer"
        aria-label={`Tiempo restante: ${seconds} segundos`}
      >
        0:{String(seconds).padStart(2, '0')}
      </span>
      <span className="timer__bar" aria-hidden="true">
        <span className="timer__fill" style={{ width: `${percent}%` }} />
      </span>
    </div>
  )
}

export default Timer
