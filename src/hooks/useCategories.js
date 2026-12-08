import { useApi } from './useApi'
import { listarCategorias } from '../services/productService'

// Função estável (fora do componente), então busca só uma vez
const requisicao = (signal) => listarCategorias({ signal })

export function useCategories() {
  const { dados, ...resto } = useApi(requisicao)
  return { categorias: dados ?? [], ...resto }
}
