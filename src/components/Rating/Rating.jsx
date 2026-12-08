import './Rating.css'

export default function Rating({ valor }) {
  const porcentagem = (valor / 5) * 100

  return (
    <span className="rating" aria-label={`Avaliação ${valor} de 5`}>
      <span className="rating__estrelas" style={{ '--preenchido': `${porcentagem}%` }} aria-hidden="true">
        ★★★★★
      </span>
      <span className="rating__valor">{valor.toFixed(1)}</span>
    </span>
  )
}
