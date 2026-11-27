import './Loader.css'

function Loader({ label }) {
  return (
    <p className="loader" role="status">
      {label}
      <span className="loader__dots" aria-hidden="true" />
    </p>
  )
}

export default Loader
