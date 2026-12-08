import Icon from '../Icon/Icon'
import { useCategories } from '../../hooks/useCategories'
import { OPCOES_ORDEM } from '../../utils/constants'
import './Filters.css'

const FAIXAS_PRECO = [
  { valor: '', rotulo: 'Qualquer preço' },
  { valor: '1000', rotulo: 'Até R$ 1.000' },
  { valor: '1500', rotulo: 'Até R$ 1.500' },
  { valor: '2000', rotulo: 'Até R$ 2.000' },
]

export default function Filters({ valores, onChange, onLimpar }) {
  const { categorias } = useCategories()
  const temFiltro = Object.values(valores).some(Boolean)

  return (
    <form className="filters" role="search" onSubmit={(e) => e.preventDefault()}>
      <div className="filters__busca">
        <Icon nome="busca" tamanho={18} />
        <label htmlFor="busca" className="visualmente-oculto">Buscar</label>
        <input
          id="busca"
          type="search"
          placeholder="Buscar por nome, cor ou tecido"
          value={valores.busca}
          onChange={(e) => onChange('busca', e.target.value)}
        />
      </div>

      <div className="filters__selects">
        <div className="campo">
          <label htmlFor="categoria">Categoria</label>
          <select id="categoria" value={valores.categoria} onChange={(e) => onChange('categoria', e.target.value)}>
            <option value="">Todas</option>
            {categorias.map((c) => (
              <option key={c.id} value={c.id}>{c.nome}</option>
            ))}
          </select>
        </div>

        <div className="campo">
          <label htmlFor="max">Preço</label>
          <select id="max" value={valores.max} onChange={(e) => onChange('max', e.target.value)}>
            {FAIXAS_PRECO.map((f) => (
              <option key={f.valor} value={f.valor}>{f.rotulo}</option>
            ))}
          </select>
        </div>

        <div className="campo">
          <label htmlFor="ordem">Ordenar por</label>
          <select id="ordem" value={valores.ordem} onChange={(e) => onChange('ordem', e.target.value)}>
            {OPCOES_ORDEM.map((o) => (
              <option key={o.valor} value={o.valor}>{o.rotulo}</option>
            ))}
          </select>
        </div>
      </div>

      {temFiltro && (
        <button type="button" className="filters__limpar link" onClick={onLimpar}>
          Limpar filtros
        </button>
      )}
    </form>
  )
}
