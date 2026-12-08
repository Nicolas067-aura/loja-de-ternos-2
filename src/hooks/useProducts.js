import { useCallback } from 'react'
import { useApi } from './useApi'
import { listarProdutos } from '../services/productService'

export function useProducts(filtros = {}) {
  // Serializa os filtros para que objetos novos com o mesmo conteúdo
  // não disparem outra requisição
  const chave = JSON.stringify(filtros)

  const requisicao = useCallback(
    (signal) => listarProdutos(JSON.parse(chave), { signal }),
    [chave],
  )

  const { dados, ...resto } = useApi(requisicao)
  return { produtos: dados ?? [], ...resto }
}
