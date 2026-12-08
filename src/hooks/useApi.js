import { useCallback, useEffect, useState } from 'react'
import axios from 'axios'

/**
 * Executa uma requisição (função que recebe um AbortSignal) e controla
 * carregando / erro / dados. A requisição deve ser memorizada com useCallback:
 * sempre que ela mudar, uma nova chamada é feita e a anterior é cancelada.
 */
export function useApi(requisicao) {
  const [tentativa, setTentativa] = useState(0)
  const [resultado, setResultado] = useState({
    requisicao: null,
    tentativa: -1,
    dados: null,
    erro: null,
  })

  useEffect(() => {
    const controle = new AbortController()

    requisicao(controle.signal)
      .then((dados) => setResultado({ requisicao, tentativa, dados, erro: null }))
      .catch((erro) => {
        if (axios.isCancel(erro)) return
        setResultado({
          requisicao,
          tentativa,
          dados: null,
          erro: erro.mensagem ?? erro.message ?? 'Erro inesperado',
        })
      })

    return () => controle.abort()
  }, [requisicao, tentativa])

  const carregando =
    resultado.requisicao !== requisicao || resultado.tentativa !== tentativa

  const recarregar = useCallback(() => setTentativa((t) => t + 1), [])

  return {
    dados: resultado.dados,
    erro: carregando ? null : resultado.erro,
    carregando,
    recarregar,
  }
}
