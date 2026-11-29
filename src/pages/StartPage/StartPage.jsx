import { useState } from 'react'
import Button from '../../components/Button/Button.jsx'
import HowToPlay from '../../components/HowToPlay/HowToPlay.jsx'
import Input from '../../components/Input/Input.jsx'
import WantedPoster from '../../components/WantedPoster/WantedPoster.jsx'
import { getLastPlayerName } from '../../services/storageService.js'
import './StartPage.css'

const MAX_NAME_LENGTH = 20

function StartPage({ onStart }) {
  const [name, setName] = useState(getLastPlayerName)

  const trimmedName = name.trim()

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!trimmedName) return
    onStart(trimmedName)
  }

  return (
    <section className="start-page">
      <h1 className="start-page__title">Palabras encadenadas</h1>
      <p>Bar de Shakky, Grove 13, Sabaody</p>
      <form className="start-page__form" onSubmit={handleSubmit}>
        <WantedPoster>
          <label className="start-page__label" htmlFor="player-name">
            ¿Con qué nombre te va a conocer el mundo?
          </label>
          <Input
            className="start-page__input"
            id="player-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Monkey D. ..."
            maxLength={MAX_NAME_LENGTH}
            autoComplete="off"
            autoFocus
          />
          <p className="start-page__bounty number-font">฿ —</p>
          <HowToPlay />
        </WantedPoster>
        <Button type="submit" className="start-page__button" disabled={!trimmedName}>
          Zarpar
        </Button>
      </form>
    </section>
  )
}

export default StartPage
