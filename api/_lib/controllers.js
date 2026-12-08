import { categorias, produtos } from './db.js'
import { enviarJson, enviarErro, lerUrl, lerCorpo, rota } from './http.js'

const precoFinal = (p) => p.precoPromocional ?? p.preco
const arredondar = (n) => Math.round(n * 100) / 100
const normalizar = (texto) =>
  texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

// GET /api/categorias
export const listarCategorias = rota(['GET'], (req, res) => {
  const comContagem = categorias.map((c) => ({
    ...c,
    total: produtos.filter((p) => p.categoria === c.id).length,
  }))
  enviarJson(res, 200, comContagem)
})

// GET /api/produtos?categoria=&busca=&ordem=&min=&max=&destaque=&limite=
export const listarProdutos = rota(['GET'], (req, res) => {
  const q = lerUrl(req).searchParams
  let lista = [...produtos]

  const categoria = q.get('categoria')
  if (categoria) lista = lista.filter((p) => p.categoria === categoria)

  const busca = q.get('busca')
  if (busca) {
    const termo = normalizar(busca)
    lista = lista.filter((p) =>
      normalizar(`${p.nome} ${p.cor} ${p.tecido}`).includes(termo),
    )
  }

  const min = Number(q.get('min'))
  const max = Number(q.get('max'))
  if (min) lista = lista.filter((p) => precoFinal(p) >= min)
  if (max) lista = lista.filter((p) => precoFinal(p) <= max)

  if (q.get('destaque') === 'true') lista = lista.filter((p) => p.destaque)

  const ordenacoes = {
    'menor-preco': (a, b) => precoFinal(a) - precoFinal(b),
    'maior-preco': (a, b) => precoFinal(b) - precoFinal(a),
    avaliacao: (a, b) => b.avaliacao - a.avaliacao,
    nome: (a, b) => a.nome.localeCompare(b.nome),
  }
  const ordem = ordenacoes[q.get('ordem')]
  if (ordem) lista.sort(ordem)

  const limite = Number(q.get('limite'))
  if (limite > 0) lista = lista.slice(0, limite)

  enviarJson(res, 200, lista)
})

// GET /api/produtos/:id
export const buscarProduto = rota(['GET'], (req, res) => {
  const partes = lerUrl(req).pathname.split('/').filter(Boolean)
  const id = Number(partes.at(-1))
  const produto = produtos.find((p) => p.id === id)

  if (!produto) return enviarErro(res, 404, 'Produto não encontrado')

  const relacionados = produtos
    .filter((p) => p.categoria === produto.categoria && p.id !== produto.id)
    .slice(0, 4)

  enviarJson(res, 200, { ...produto, relacionados })
})

// POST /api/pedidos
// Corpo: { itens: [{ id, tamanho, quantidade }] }
export const criarPedido = rota(['POST'], async (req, res) => {
  const { itens } = await lerCorpo(req)

  if (!Array.isArray(itens) || itens.length === 0) {
    return enviarErro(res, 400, 'O pedido não tem itens')
  }

  // O preço é sempre recalculado no servidor, nunca confiamos no front.
  const itensValidados = []
  for (const item of itens) {
    const produto = produtos.find((p) => p.id === Number(item.id))
    const quantidade = Number(item.quantidade)

    if (!produto) return enviarErro(res, 400, `Produto ${item.id} não existe`)
    if (!produto.tamanhos.includes(item.tamanho)) {
      return enviarErro(res, 400, `Tamanho ${item.tamanho} indisponível`)
    }
    if (!Number.isInteger(quantidade) || quantidade < 1) {
      return enviarErro(res, 400, 'Quantidade inválida')
    }
    if (quantidade > produto.estoque) {
      return enviarErro(res, 409, `Estoque insuficiente para ${produto.nome}`)
    }

    itensValidados.push({
      id: produto.id,
      nome: produto.nome,
      tamanho: item.tamanho,
      quantidade,
      precoUnitario: precoFinal(produto),
      total: arredondar(precoFinal(produto) * quantidade),
    })
  }

  enviarJson(res, 201, {
    id: `PED-${Date.now().toString(36).toUpperCase()}`,
    criadoEm: new Date().toISOString(),
    itens: itensValidados,
    total: arredondar(itensValidados.reduce((soma, i) => soma + i.total, 0)),
  })
})
