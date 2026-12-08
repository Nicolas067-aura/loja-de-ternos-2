import api from './api'

// itens: [{ id, tamanho, quantidade }]
export async function criarPedido(itens) {
  const { data } = await api.post('/pedidos', { itens })
  return data
}
