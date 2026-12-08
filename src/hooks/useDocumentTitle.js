import { useEffect } from 'react'

export function useDocumentTitle(titulo) {
  useEffect(() => {
    document.title = titulo ? `${titulo} | Sartoria Nobre` : 'Sartoria Nobre | Ternos'
  }, [titulo])
}
