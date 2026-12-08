import { Link } from 'react-router-dom'
import CategoryList from '../../components/CategoryList/CategoryList'
import ProductGrid from '../../components/ProductGrid/ProductGrid'
import { useProducts } from '../../hooks/useProducts'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import './Home.css'

export default function Home() {
  useDocumentTitle()
  const { produtos, carregando, erro, recarregar } = useProducts({ destaque: true, limite: 4 })

  return (
    <>
      <section className="hero">
        <div className="container hero__conteudo">
          <span className="hero__sobretitulo">Coleção 2027</span>
          <h1>O terno certo para cada ocasião.</h1>
          <p>
            Do escritório ao altar: modelos slim, clássicos, smokings e linho, com ajuste de barra
            e manga incluso.
          </p>
          <div className="hero__acoes">
            <Link to="/catalogo" className="btn btn--destaque">Ver catálogo</Link>
            <Link to="/catalogo?categoria=casamento" className="btn hero__btn-secundario">
              Linha casamento
            </Link>
          </div>
        </div>
      </section>

      <section className="secao">
        <div className="container">
          <div className="secao__titulo">
            <h2>Categorias</h2>
          </div>
          <CategoryList />
        </div>
      </section>

      <section className="secao home__destaques">
        <div className="container">
          <div className="secao__titulo">
            <h2>Destaques</h2>
            <Link to="/catalogo" className="link">Ver todos →</Link>
          </div>
          <ProductGrid
            produtos={produtos}
            carregando={carregando}
            erro={erro}
            onTentarNovamente={recarregar}
            quantidadeEsqueleto={4}
          />
        </div>
      </section>
    </>
  )
}
