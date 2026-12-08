import ProductCard from '../ProductCard/ProductCard'
import { ErrorMessage, EmptyState } from '../Feedback/Feedback'
import './ProductGrid.css'

export default function ProductGrid({ produtos, carregando, erro, onTentarNovamente, quantidadeEsqueleto = 8 }) {
  if (erro) return <ErrorMessage mensagem={erro} onTentarNovamente={onTentarNovamente} />

  if (carregando) {
    return (
      <div className="product-grid" aria-busy="true" aria-label="Carregando produtos">
        {Array.from({ length: quantidadeEsqueleto }, (_, i) => (
          <div key={i} className="product-grid__esqueleto" />
        ))}
      </div>
    )
  }

  if (produtos.length === 0) {
    return (
      <EmptyState titulo="Nenhum terno encontrado">
        Tente mudar os filtros ou buscar por outro termo.
      </EmptyState>
    )
  }

  return (
    <div className="product-grid">
      {produtos.map((produto) => (
        <ProductCard key={produto.id} produto={produto} />
      ))}
    </div>
  )
}
