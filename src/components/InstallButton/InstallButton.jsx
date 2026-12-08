import Icon from '../Icon/Icon'
import { useInstallPrompt } from '../../hooks/useInstallPrompt'
import './InstallButton.css'

export default function InstallButton() {
  const { podeInstalar, instalar } = useInstallPrompt()
  if (!podeInstalar) return null

  return (
    <button className="install-btn" onClick={instalar}>
      <Icon nome="download" tamanho={18} />
      <span>Instalar app</span>
    </button>
  )
}
