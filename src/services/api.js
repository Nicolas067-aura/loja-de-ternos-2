import axios from 'axios'

// Instância única do axios usada por todos os services
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? '/api',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
})

// Padroniza a mensagem de erro para os componentes
api.interceptors.response.use(
  (resposta) => resposta,
  (erro) => {
    const mensagem =
      erro.response?.data?.erro ??
      (erro.code === 'ECONNABORTED'
        ? 'O servidor demorou para responder.'
        : !navigator.onLine
          ? 'Você está offline.'
          : 'Não foi possível falar com o servidor.')
    return Promise.reject(Object.assign(erro, { mensagem }))
  },
)

export default api
