import { formatarPreco, precoFinal } from '../../utils/format'
import './PriceTag.css'

export default function PriceTag({ produto, grande = false }) {
  return (
    <div className={`price-tag ${grande ? 'price-tag--grande' : ''}`}>
      {produto.precoPromocional && (
        <span className="price-tag__antigo">{formatarPreco(produto.preco)}</span>
      )}
      <span className="price-tag__atual">{formatarPreco(precoFinal(produto))}</span>
    </div>
  )
}
