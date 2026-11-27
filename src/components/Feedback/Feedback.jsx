import Button from '../Button/Button.jsx'
import './Feedback.css'

function Feedback({ struckWord, message, onRetry }) {
  return (
    <div className="feedback">
      {struckWord && <s className="feedback__word">{struckWord}</s>}
      <p className="feedback__message">{message}</p>
      {onRetry && (
        <Button onMouseDown={(event) => event.preventDefault()} onClick={onRetry}>
          Reintentar
        </Button>
      )}
    </div>
  )
}

export default Feedback
