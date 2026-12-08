import Icon from '../../Icon/Icon'
import './Footer.css'

const beneficios = [
  { icone: 'caminhao', titulo: 'Entrega rápida', texto: 'Para todo o Brasil' },
  { icone: 'tesoura', titulo: 'Ajuste incluso', texto: 'Barra e manga sem custo' },
  { icone: 'troca', titulo: 'Troca fácil', texto: 'Até 30 dias após a entrega' },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <ul className="footer__beneficios">
          {beneficios.map((b) => (
            <li key={b.titulo}>
              <Icon nome={b.icone} tamanho={28} />
              <div>
                <strong>{b.titulo}</strong>
                <span>{b.texto}</span>
              </div>
            </li>
          ))}
        </ul>
        <p className="footer__copy">
          © {new Date().getFullYear()} Sartoria Nobre — projeto de estudo com React, Axios e PWA.
        </p>
      </div>
    </footer>
  )
}
