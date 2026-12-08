import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import Icon from '../../Icon/Icon'
import InstallButton from '../../InstallButton/InstallButton'
import { useCart } from '../../../hooks/useCart'
import './Header.css'

const links = [
  { para: '/', rotulo: 'Início' },
  { para: '/catalogo', rotulo: 'Catálogo' },
  { para: '/catalogo?categoria=casamento', rotulo: 'Casamento' },
  { para: '/catalogo?categoria=smoking', rotulo: 'Smoking' },
]

export default function Header() {
  const [menuAberto, setMenuAberto] = useState(false)
  const { quantidadeTotal } = useCart()
  const fecharMenu = () => setMenuAberto(false)

  return (
    <header className="header">
      <div className="container header__conteudo">
        <button
          className="header__menu-btn"
          onClick={() => setMenuAberto((aberto) => !aberto)}
          aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuAberto}
        >
          <Icon nome={menuAberto ? 'fechar' : 'menu'} />
        </button>

        <Link to="/" className="header__logo" onClick={fecharMenu}>
          Sartoria <span>Nobre</span>
        </Link>

        <nav className={`header__nav ${menuAberto ? 'header__nav--aberto' : ''}`}>
          {links.map((link) => (
            <NavLink key={link.para} to={link.para} end onClick={fecharMenu}>
              {link.rotulo}
            </NavLink>
          ))}
        </nav>

        <div className="header__acoes">
          <InstallButton />
          <Link to="/carrinho" className="header__carrinho" aria-label={`Carrinho com ${quantidadeTotal} itens`}>
            <Icon nome="carrinho" />
            {quantidadeTotal > 0 && <span className="header__badge">{quantidadeTotal}</span>}
          </Link>
        </div>
      </div>
    </header>
  )
}
