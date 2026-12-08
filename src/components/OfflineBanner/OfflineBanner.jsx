import Icon from '../Icon/Icon'
import { useOnlineStatus } from '../../hooks/useOnlineStatus'
import './OfflineBanner.css'

export default function OfflineBanner() {
  const online = useOnlineStatus()
  if (online) return null

  return (
    <div className="offline-banner" role="status">
      <Icon nome="offline" tamanho={18} />
      Você está offline. Mostrando o catálogo salvo no aparelho.
    </div>
  )
}
