import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import CartItem from '../../components/CartItem/CartItem'
import OrderSummary from '../../components/OrderSummary/OrderSummary'
import { EmptyState } from '../../components/Feedback/Feedback'
import { useCart } from '../../hooks/useCart'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { criarPedido } from '../../services/orderService'
import './Cart.css'

export default function Cart() {
  useDocumentTitle('Carrinho')
  const navigate = useNavigate()
  const { itens, quantidadeTotal, total, limpar } = useCart()
  const [enviando, setEnviando] = useState(false)
  const [erro, setErro] = useState(null)

  const finalizar = async () => {
    setEnviando(true)
    setErro(null)
    try {
      const pedido = await criarPedido(
        itens.map(({ id, tamanho, quantidade }) => ({ id, tamanho, quantidade })),
      )
      limpar()
      navigate(`/pedido/${pedido.id}`, { replace: true, state: { pedido } })
    } catch (e) {
      setErro(e.mensagem ?? 'Não foi possível finalizar o pedido.')
      setEnviando(false)
    }
  }

  if (itens.length === 0) {
    return (
      <div className="container secao">
        <EmptyState
          titulo="Seu carrinho está vazio"
          acao={<Link to="/catalogo" className="btn btn--primario">Explorar ternos</Link>}
        >
          Que tal dar uma olhada nos nossos destaques?
        </EmptyState>
      </div>
    )
  }

  return (
    <div className="container secao">
      <h1>Carrinho</h1>

      <div className="cart">
        <section>
          <ul className="cart__lista">
            {itens.map((item) => (
              <CartItem key={item.chave} item={item} />
            ))}
          </ul>

          <div className="cart__rodape">
            <Link to="/catalogo" className="link">← Continuar comprando</Link>
            <button className="cart__limpar" onClick={limpar}>Esvaziar carrinho</button>
          </div>
        </section>

        <OrderSummary quantidade={quantidadeTotal} total={total}>
          {erro && <p className="order-summary__erro" role="alert">{erro}</p>}
          <button className="btn btn--destaque btn--bloco" onClick={finalizar} disabled={enviando}>
            {enviando ? 'Enviando...' : 'Finalizar pedido'}
          </button>
        </OrderSummary>
      </div>
    </div>
  )
}
