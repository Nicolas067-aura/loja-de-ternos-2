// Helpers HTTP que funcionam tanto nas funções da Vercel quanto no
// middleware do Vite (Node puro), sem depender de req.query / res.json.

export function enviarJson(res, status, dados) {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  res.end(JSON.stringify(dados))
}

export function enviarErro(res, status, mensagem) {
  enviarJson(res, status, { erro: mensagem })
}

export function lerUrl(req) {
  return new URL(req.url, 'http://localhost')
}

export async function lerCorpo(req) {
  // A Vercel já entrega o corpo parseado em req.body
  if (req.body !== undefined) {
    return typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body
  }

  const partes = []
  for await (const parte of req) partes.push(parte)
  const texto = Buffer.concat(partes).toString('utf-8')
  return texto ? JSON.parse(texto) : {}
}

// Envolve um controlador: trata OPTIONS (CORS), método não permitido e erros.
export function rota(metodos, controlador) {
  return async (req, res) => {
    if (req.method === 'OPTIONS') return enviarJson(res, 204, {})
    if (!metodos.includes(req.method)) {
      return enviarErro(res, 405, `Método ${req.method} não permitido`)
    }
    try {
      await controlador(req, res)
    } catch (erro) {
      console.error(erro)
      const status = erro instanceof SyntaxError ? 400 : 500
      enviarErro(res, status, status === 400 ? 'JSON inválido' : 'Erro interno')
    }
  }
}
