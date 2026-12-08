import { Outlet } from 'react-router-dom'
import Header from '../Header/Header'
import Footer from '../Footer/Footer'
import OfflineBanner from '../../OfflineBanner/OfflineBanner'
import ScrollToTop from '../../ScrollToTop/ScrollToTop'
import './Layout.css'

export default function Layout() {
  return (
    <div className="layout">
      <ScrollToTop />
      <Header />
      <OfflineBanner />
      <main className="layout__main">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
