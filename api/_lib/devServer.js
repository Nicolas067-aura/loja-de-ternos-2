// Plugin do Vite que serve a pasta /api localmente (npm run dev / preview),
// imitando o roteamento das funções serverless da Vercel.
import {
  listarCategorias,
  listarProdutos,
  buscarProduto,
  criarPedido,
} from './controllers.js'
import { enviarErro } from './http.js'

const rotas = [
  { padrao: /^\/api\/categorias\/?$/, handler: listarCategorias },
  { padrao: /^\/api\/produtos\/?$/, handler: listarProdutos },
  { padrao: /^\/api\/produtos\/[^/]+\/?$/, handler: buscarProduto },
  { padrao: /^\/api\/pedidos\/?$/, handler: criarPedido },
]

function middleware(req, res, next) {
  const caminho = req.url.split('?')[0]
  if (!caminho.startsWith('/api/')) return next()

  const rota = rotas.find((r) => r.padrao.test(caminho))
  if (!rota) return enviarErro(res, 404, 'Rota não encontrada')

  // Pequeno atraso para simular a rede e ver os estados de carregamento
  setTimeout(() => rota.handler(req, res), 300)
}

export function apiDevServer() {
  return {
    name: 'api-dev-server',
    configureServer(server) {
      server.middlewares.use(middleware)
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware)
    },
  }
}
