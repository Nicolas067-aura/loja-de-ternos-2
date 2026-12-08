import { Link } from 'react-router-dom'
import { useCategories } from '../../hooks/useCategories'
import './CategoryList.css'

export default function CategoryList() {
  const { categorias, carregando, erro } = useCategories()

  if (erro) return null

  return (
    <div className="category-list">
      {carregando
        ? Array.from({ length: 6 }, (_, i) => <div key={i} className="category-list__item category-list__item--vazio" />)
        : categorias.map((categoria) => (
            <Link key={categoria.id} to={`/catalogo?categoria=${categoria.id}`} className="category-list__item">
              <strong>{categoria.nome}</strong>
              <span>{categoria.descricao}</span>
              <small>{categoria.total} modelos</small>
            </Link>
          ))}
    </div>
  )
}
