import { useEffect, useMemo, useReducer } from 'react'
import { CartContext } from './CartContext'
import { cartReducer } from './cartReducer'

const CHAVE_STORAGE = 'sartoria:carrinho'

function carregarCarrinho() {
  try {
    return JSON.parse(localStorage.getItem(CHAVE_STORAGE)) ?? []
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [itens, dispatch] = useReducer(cartReducer, [], carregarCarrinho)

  // Salva o carrinho para não perder ao recarregar a página
  useEffect(() => {
    localStorage.setItem(CHAVE_STORAGE, JSON.stringify(itens))
  }, [itens])

  const valor = useMemo(
    () => ({
      itens,
      quantidadeTotal: itens.reduce((soma, item) => soma + item.quantidade, 0),
      total: itens.reduce((soma, item) => soma + item.preco * item.quantidade, 0),
      adicionar: (produto, tamanho, quantidade = 1) =>
        dispatch({ tipo: 'adicionar', produto, tamanho, quantidade }),
      alterarQuantidade: (chave, quantidade) =>
        dispatch({ tipo: 'alterarQuantidade', chave, quantidade }),
      remover: (chave) => dispatch({ tipo: 'remover', chave }),
      limpar: () => dispatch({ tipo: 'limpar' }),
    }),
    [itens],
  )

  return <CartContext.Provider value={valor}>{children}</CartContext.Provider>
}
