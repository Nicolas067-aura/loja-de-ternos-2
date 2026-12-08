import { Link } from 'react-router-dom'
import Icon from '../Icon/Icon'
import QuantitySelector from '../QuantitySelector/QuantitySelector'
import { useCart } from '../../hooks/useCart'
import { formatarPreco } from '../../utils/format'
import './CartItem.css'

export default function CartItem({ item }) {
  const { alterarQuantidade, remover } = useCart()

  return (
    <li className="cart-item">
      <Link to={`/produto/${item.id}`} className="cart-item__imagem">
        <img src={item.imagem} alt={item.nome} width="400" height="500" />
      </Link>

      <div className="cart-item__info">
        <Link to={`/produto/${item.id}`} className="cart-item__nome">{item.nome}</Link>
        <span className="cart-item__detalhe">Tamanho {item.tamanho} · {formatarPreco(item.preco)} cada</span>

        <div className="cart-item__acoes">
          <QuantitySelector
            valor={item.quantidade}
            max={item.estoque}
            onChange={(quantidade) => alterarQuantidade(item.chave, quantidade)}
          />
          <button className="cart-item__remover" onClick={() => remover(item.chave)} aria-label={`Remover ${item.nome}`}>
            <Icon nome="lixeira" tamanho={18} />
          </button>
        </div>
      </div>

      <strong className="cart-item__total">{formatarPreco(item.preco * item.quantidade)}</strong>
    </li>
  )
}
