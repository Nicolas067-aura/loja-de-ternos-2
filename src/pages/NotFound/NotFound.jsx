import { Link } from 'react-router-dom'
import { EmptyState } from '../../components/Feedback/Feedback'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'

export default function NotFound() {
  useDocumentTitle('Página não encontrada')

  return (
    <div className="container secao">
      <EmptyState
        titulo="404 — Página não encontrada"
        acao={<Link to="/" className="btn btn--primario">Voltar ao início</Link>}
      >
        O endereço que você acessou não existe ou foi removido.
      </EmptyState>
    </div>
  )
}
