import './WantedPoster.css'

function WantedPoster({ className = '', children }) {
  return (
    <div className={`wanted-poster ${className}`}>
      <p className="wanted-poster__title">WANTED</p>
      <p className="wanted-poster__subtitle">DEAD OR ALIVE</p>
      {children}
    </div>
  )
}

export default WantedPoster
