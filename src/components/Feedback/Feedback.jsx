import './Feedback.css'

export function Loader({ texto = 'Carregando...' }) {
  return (
    <div className="feedback" role="status">
      <span className="feedback__spinner" aria-hidden="true" />
      <p>{texto}</p>
    </div>
  )
}

export function ErrorMessage({ mensagem, onTentarNovamente }) {
  return (
    <div className="feedback feedback--erro" role="alert">
      <h3>Ops! Algo deu errado.</h3>
      <p>{mensagem}</p>
      {onTentarNovamente && (
        <button className="btn btn--contorno" onClick={onTentarNovamente}>
          Tentar novamente
        </button>
      )}
    </div>
  )
}

export function EmptyState({ titulo, children, acao }) {
  return (
    <div className="feedback">
      <h3>{titulo}</h3>
      {children && <p>{children}</p>}
      {acao}
    </div>
  )
}
