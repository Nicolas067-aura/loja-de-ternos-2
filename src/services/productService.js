import api from './api'

export async function listarProdutos(filtros = {}, config = {}) {
  // Remove filtros vazios para não poluir a URL
  const params = Object.fromEntries(
    Object.entries(filtros).filter(([, valor]) => valor !== '' && valor != null),
  )
  const { data } = await api.get('/produtos', { params, ...config })
  return data
}

export async function buscarProduto(id, config = {}) {
  const { data } = await api.get(`/produtos/${id}`, config)
  return data
}

export async function listarCategorias(config = {}) {
  const { data } = await api.get('/categorias', config)
  return data
}
