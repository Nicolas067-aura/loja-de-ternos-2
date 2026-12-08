import './SizeSelector.css'

export default function SizeSelector({ tamanhos, selecionado, onSelecionar, desabilitado }) {
  return (
    <fieldset className="size-selector" disabled={desabilitado}>
      <legend>Tamanho</legend>
      <div className="size-selector__opcoes">
        {tamanhos.map((tamanho) => (
          <label key={tamanho} className={selecionado === tamanho ? 'ativo' : ''}>
            <input
              type="radio"
              name="tamanho"
              value={tamanho}
              checked={selecionado === tamanho}
              onChange={() => onSelecionar(tamanho)}
            />
            {tamanho}
          </label>
        ))}
      </div>
    </fieldset>
  )
}
