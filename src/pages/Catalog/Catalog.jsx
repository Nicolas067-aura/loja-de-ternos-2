import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Filters from '../../components/Filters/Filters'
import ProductGrid from '../../components/ProductGrid/ProductGrid'
import { useProducts } from '../../hooks/useProducts'
import { useDebounce } from '../../hooks/useDebounce'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import './Catalog.css'

export default function Catalog() {
  useDocumentTitle('Catálogo')
  const [params, setParams] = useSearchParams()

  // A busca é digitada localmente e só vai para a URL/API após o debounce
  const [buscaDigitada, setBuscaDigitada] = useState(params.get('busca') ?? '')
  const busca = useDebounce(buscaDigitada.trim(), 400)

  const filtros = {
    categoria: params.get('categoria') ?? '',
    ordem: params.get('ordem') ?? '',
    max: params.get('max') ?? '',
    busca: params.get('busca') ?? '',
  }

  const atualizarParam = (campo, valor) => {
    setParams(
      (atuais) => {
        const novos = new URLSearchParams(atuais)
        if (valor) novos.set(campo, valor)
        else novos.delete(campo)
        return novos
      },
      { replace: true },
    )
  }

  useEffect(() => {
    atualizarParam('busca', busca)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [busca])

  const { produtos, carregando, erro, recarregar } = useProducts(filtros)

  const aoMudarFiltro = (campo, valor) => {
    if (campo === 'busca') setBuscaDigitada(valor)
    else atualizarParam(campo, valor)
  }

  const limpar = () => {
    setBuscaDigitada('')
    setParams({}, { replace: true })
  }

  return (
    <div className="container secao">
      <header className="catalog__cabecalho">
        <h1>Catálogo</h1>
        {!carregando && !erro && (
          <span>{produtos.length} {produtos.length === 1 ? 'modelo' : 'modelos'}</span>
        )}
      </header>

      <Filters valores={{ ...filtros, busca: buscaDigitada }} onChange={aoMudarFiltro} onLimpar={limpar} />

      <ProductGrid produtos={produtos} carregando={carregando} erro={erro} onTentarNovamente={recarregar} />
    </div>
  )
}
