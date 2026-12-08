import { formatarPreco } from '../../utils/format'
import './OrderSummary.css'

export default function OrderSummary({ quantidade, total, children }) {
  return (
    <aside className="order-summary">
      <h2>Resumo do pedido</h2>
      <dl>
        <div>
          <dt>Itens</dt>
          <dd>{quantidade}</dd>
        </div>
        <div className="order-summary__total">
          <dt>Total</dt>
          <dd>{formatarPreco(total)}</dd>
        </div>
      </dl>
      {children}
    </aside>
  )
}
