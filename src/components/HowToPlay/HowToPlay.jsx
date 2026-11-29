import { useState } from 'react'
import Button from '../Button/Button.jsx'
import './HowToPlay.css'

function HowToPlay() {
  const [isOpen, setIsOpen] = useState(false)

  const close = () => setIsOpen(false)

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') close()
    if (event.key === 'Tab') event.preventDefault()
  }

  return (
    <>
      <Button
        className="how-to-play__trigger"
        onClick={() => setIsOpen(true)}
        aria-label="¿Cómo se juega?"
        title="¿Cómo se juega?"
      >
        ?
      </Button>
      {isOpen && (
        <div className="how-to-play__overlay" onKeyDown={handleKeyDown} tabIndex={-1}>
          <div
            className="how-to-play__card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="how-to-play-title"
          >
            <h2 id="how-to-play-title" className="how-to-play__title">
              Reglas del bar
            </h2>
            <ul className="how-to-play__rules">
              <li>Formá la cadena de palabras más larga que puedas.</li>
              <li>
                Cada palabra empieza con la última letra de la anterior: casa, árbol, luna.
              </li>
              <li>Las palabras tienen que existir y no se pueden repetir.</li>
              <li>El reloj arranca con tu primera palabra válida.</li>
              <li>
                Tenés <span className="how-to-play__number number-font">15</span>{' '}
                segundos. Cada palabra válida los reinicia.
              </li>
              <li>
                Cada letra suma{' '}
                <span className="how-to-play__number number-font">฿ 1</span> a tu recompensa.
              </li>
            </ul>
            <Button className="how-to-play__close" onClick={close} autoFocus>
              Entendido
            </Button>
          </div>
        </div>
      )}
    </>
  )
}

export default HowToPlay
