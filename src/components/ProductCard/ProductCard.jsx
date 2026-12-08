import { Link } from 'react-router-dom'
import PriceTag from '../PriceTag/PriceTag'
import Rating from '../Rating/Rating'
import { percentualDesconto } from '../../utils/format'
import './ProductCard.css'

export default function ProductCard({ produto }) {
  const desconto = percentualDesconto(produto)
  const esgotado = produto.estoque === 0

  return (
    <article className={`product-card ${esgotado ? 'product-card--esgotado' : ''}`}>
      <Link to={`/produto/${produto.id}`} className="product-card__link">
        <div className="product-card__imagem">
          <img src={produto.imagem} alt={produto.nome} loading="lazy" width="400" height="500" />
          {desconto > 0 && <span className="product-card__selo">-{desconto}%</span>}
          {esgotado && <span className="product-card__selo product-card__selo--esgotado">Esgotado</span>}
        </div>
        <div className="product-card__info">
          <span className="product-card__tecido">{produto.tecido}</span>
          <h3 className="product-card__nome">{produto.nome}</h3>
          <Rating valor={produto.avaliacao} />
          <PriceTag produto={produto} />
        </div>
      </Link>
    </article>
  )
}
