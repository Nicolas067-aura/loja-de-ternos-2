# Sartoria Nobre — E-commerce de ternos

E-commerce de ternos feito com **React 19 + Vite**, **Axios**, **React Router** e **PWA** (vite-plugin-pwa).
Inclui uma **API própria** (funções serverless em `/api`).

## Como rodar

```bash
npm install
npm run dev       # front + API em http://localhost:5173
npm run build     # gera /dist com service worker
npm run preview   # testa o build (PWA/offline) com a API
```

Não precisa subir um servidor separado: um plugin do Vite (`api/_lib/devServer.js`)
atende as rotas `/api/*` no `dev` e no `preview`. Na Vercel, os mesmos arquivos de `/api`
viram funções serverless automaticamente.

## Estrutura

```
api/                      API (funções serverless da Vercel)
  _lib/db.js              dados (produtos e categorias)
  _lib/controllers.js     regras: filtros, busca e pedido
  _lib/http.js            helpers (JSON, CORS, leitura do corpo)
  _lib/devServer.js       plugin do Vite que serve a API localmente
  categorias.js           GET  /api/categorias
  produtos/index.js       GET  /api/produtos
  produtos/[id].js        GET  /api/produtos/:id
  pedidos.js              POST /api/pedidos
public/                   ícones do PWA e imagens dos produtos
scripts/gerar-assets.js   gera as imagens SVG e os ícones PNG (npm run assets)
src/
  components/             componentes reutilizáveis (cada um com seu .css)
    layout/               Header, Footer, Layout
  context/                CartContext + CartProvider + cartReducer
  hooks/                  useApi, useProducts, useProduct, useCategories, useCart,
                          useDebounce, useOnlineStatus, useInstallPrompt...
  pages/                  Home, Catalog, ProductDetails, Cart, OrderSuccess, NotFound
  routes/AppRoutes.jsx    rotas da aplicação
  services/               instância do axios + chamadas da API
  styles/global.css       variáveis, reset e utilitários
  utils/                  formatação e constantes
```

## Endpoints da API

| Método | Rota | Descrição |
| --- | --- | --- |
| GET | `/api/categorias` | Categorias com total de produtos |
| GET | `/api/produtos` | Lista. Query: `categoria`, `busca`, `ordem` (`menor-preco`, `maior-preco`, `avaliacao`, `nome`), `min`, `max`, `destaque`, `limite` |
| GET | `/api/produtos/:id` | Detalhe + produtos relacionados |
| POST | `/api/pedidos` | Cria pedido. O servidor valida estoque/tamanho e recalcula os preços |

Exemplo de corpo do pedido:

```json
{ "itens": [{ "id": 1, "tamanho": "48", "quantidade": 1 }] }
```

> Os dados ficam em memória: os pedidos não são salvos de verdade. Para persistir,
> troque `api/_lib/db.js` por um banco de dados.

## PWA

- Instalável (manifest + ícones + botão "Instalar app" no header).
- O app e as imagens ficam em cache; respostas da API usam `NetworkFirst`,
  então o catálogo já visitado funciona offline (aparece um aviso quando sem internet).
- O carrinho é salvo no `localStorage`.

## Deploy na Vercel

Basta importar o repositório. O `vercel.json` redireciona as rotas do React para o
`index.html` sem afetar `/api/*`.
