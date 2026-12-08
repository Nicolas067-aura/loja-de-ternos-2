import { useCallback } from 'react'
import { useApi } from './useApi'
import { buscarProduto } from '../services/productService'

export function useProduct(id) {
  const requisicao = useCallback((signal) => buscarProduto(id, { signal }), [id])
  const { dados, ...resto } = useApi(requisicao)
  return { produto: dados, ...resto }
}
