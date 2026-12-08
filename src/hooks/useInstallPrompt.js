import { useEffect, useState } from 'react'

// Captura o evento "beforeinstallprompt" para mostrar um botão
// "Instalar app" próprio (Chrome/Edge/Android).
export function useInstallPrompt() {
  const [evento, setEvento] = useState(null)

  useEffect(() => {
    const aoPoderInstalar = (e) => {
      e.preventDefault()
      setEvento(e)
    }
    const aoInstalar = () => setEvento(null)

    window.addEventListener('beforeinstallprompt', aoPoderInstalar)
    window.addEventListener('appinstalled', aoInstalar)
    return () => {
      window.removeEventListener('beforeinstallprompt', aoPoderInstalar)
      window.removeEventListener('appinstalled', aoInstalar)
    }
  }, [])

  const instalar = async () => {
    if (!evento) return
    evento.prompt()
    await evento.userChoice
    setEvento(null)
  }

  return { podeInstalar: Boolean(evento), instalar }
}
