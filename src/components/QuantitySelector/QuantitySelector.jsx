import Icon from '../Icon/Icon'
import './QuantitySelector.css'

export default function QuantitySelector({ valor, min = 1, max, onChange }) {
  return (
    <div className="quantity-selector">
      <button type="button" onClick={() => onChange(valor - 1)} disabled={valor <= min} aria-label="Diminuir quantidade">
        <Icon nome="menos" tamanho={16} />
      </button>
      <span aria-live="polite">{valor}</span>
      <button type="button" onClick={() => onChange(valor + 1)} disabled={valor >= max} aria-label="Aumentar quantidade">
        <Icon nome="mais" tamanho={16} />
      </button>
    </div>
  )
}
