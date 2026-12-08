import { Link, useLocation, useParams } from 'react-router-dom'
import Icon from '../../components/Icon/Icon'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { formatarPreco } from '../../utils/format'
import './OrderSuccess.css'

export default function OrderSuccess() {
  useDocumentTitle('Pedido confirmado')
  const { id } = useParams()
  const pedido = useLocation().state?.pedido

  return (
    <div className="container secao">
      <div className="order-success">
        <span className="order-success__icone">
          <Icon nome="check" tamanho={40} />
        </span>
        <h1>Pedido confirmado!</h1>
        <p>
          Número do pedido: <strong>{id}</strong>
        </p>

        {pedido && (
          <ul className="order-success__itens">
            {pedido.itens.map((item) => (
              <li key={`${item.id}-${item.tamanho}`}>
                <span>{item.quantidade}x {item.nome} — tam. {item.tamanho}</span>
                <span>{formatarPreco(item.total)}</span>
              </li>
            ))}
            <li className="order-success__total">
              <span>Total</span>
              <span>{formatarPreco(pedido.total)}</span>
            </li>
          </ul>
        )}

        <Link to="/catalogo" className="btn btn--primario">Continuar comprando</Link>
      </div>
    </div>
  )
}
