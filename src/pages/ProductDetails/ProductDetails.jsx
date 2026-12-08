import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Icon from '../../components/Icon/Icon'
import PriceTag from '../../components/PriceTag/PriceTag'
import Rating from '../../components/Rating/Rating'
import SizeSelector from '../../components/SizeSelector/SizeSelector'
import QuantitySelector from '../../components/QuantitySelector/QuantitySelector'
import ProductGrid from '../../components/ProductGrid/ProductGrid'
import { Loader, ErrorMessage } from '../../components/Feedback/Feedback'
import { useProduct } from '../../hooks/useProduct'
import { useCart } from '../../hooks/useCart'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { percentualDesconto } from '../../utils/format'
import './ProductDetails.css'

export default function ProductDetails() {
  const { id } = useParams()
  // A key reinicia o estado (tamanho/quantidade) ao trocar de produto
  return <ProductContent key={id} id={id} />
}

function ProductContent({ id }) {
  const { produto, carregando, erro, recarregar } = useProduct(id)
  const { adicionar } = useCart()
  const [tamanho, setTamanho] = useState('')
  const [quantidade, setQuantidade] = useState(1)
  const [aviso, setAviso] = useState(null)

  useDocumentTitle(produto?.nome)

  if (carregando) return <Loader texto="Carregando produto..." />
  if (erro) {
    return (
      <div className="container">
        <ErrorMessage mensagem={erro} onTentarNovamente={recarregar} />
        <p className="product-details__voltar-erro">
          <Link to="/catalogo" className="link">← Voltar ao catálogo</Link>
        </p>
      </div>
    )
  }

  const esgotado = produto.estoque === 0
  const desconto = percentualDesconto(produto)

  const aoAdicionar = () => {
    if (!tamanho) {
      setAviso({ tipo: 'erro', texto: 'Escolha um tamanho antes de adicionar.' })
      return
    }
    adicionar(produto, tamanho, quantidade)
    setAviso({ tipo: 'sucesso', texto: `${quantidade}x ${produto.nome} (tam. ${tamanho}) adicionado!` })
  }

  return (
    <div className="container secao">
      <Link to="/catalogo" className="product-details__voltar">
        <Icon nome="voltar" tamanho={18} /> Catálogo
      </Link>

      <div className="product-details">
        <div className="product-details__imagem">
          <img src={produto.imagem} alt={produto.nome} width="400" height="500" />
          {desconto > 0 && <span className="product-details__selo">-{desconto}%</span>}
        </div>

        <div className="product-details__info">
          <span className="product-details__tecido">{produto.tecido} · {produto.cor}</span>
          <h1>{produto.nome}</h1>
          <Rating valor={produto.avaliacao} />

          <PriceTag produto={produto} grande />

          <p className="product-details__descricao">{produto.descricao}</p>

          <SizeSelector
            tamanhos={produto.tamanhos}
            selecionado={tamanho}
            onSelecionar={(t) => {
              setTamanho(t)
              setAviso(null)
            }}
            desabilitado={esgotado}
          />

          <div className="product-details__compra">
            <QuantitySelector valor={quantidade} max={Math.max(1, produto.estoque)} onChange={setQuantidade} />
            <button className="btn btn--primario product-details__botao" onClick={aoAdicionar} disabled={esgotado}>
              <Icon nome="carrinho" tamanho={18} />
              {esgotado ? 'Esgotado' : 'Adicionar ao carrinho'}
            </button>
          </div>

          {!esgotado && produto.estoque <= 5 && (
            <p className="product-details__estoque">Restam apenas {produto.estoque} unidades!</p>
          )}

          {aviso && (
            <p className={`product-details__aviso product-details__aviso--${aviso.tipo}`} role="status">
              {aviso.tipo === 'sucesso' && <Icon nome="check" tamanho={18} />}
              {aviso.texto}
              {aviso.tipo === 'sucesso' && <Link to="/carrinho" className="link">Ver carrinho</Link>}
            </p>
          )}
        </div>
      </div>

      {produto.relacionados.length > 0 && (
        <section className="secao">
          <div className="secao__titulo">
            <h2>Você também pode gostar</h2>
          </div>
          <ProductGrid produtos={produto.relacionados} carregando={false} />
        </section>
      )}
    </div>
  )
}
