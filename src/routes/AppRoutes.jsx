import { Route, Routes } from 'react-router-dom'
import Layout from '../components/layout/Layout/Layout'
import Home from '../pages/Home/Home'
import Catalog from '../pages/Catalog/Catalog'
import ProductDetails from '../pages/ProductDetails/ProductDetails'
import Cart from '../pages/Cart/Cart'
import OrderSuccess from '../pages/OrderSuccess/OrderSuccess'
import NotFound from '../pages/NotFound/NotFound'

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="catalogo" element={<Catalog />} />
        <Route path="produto/:id" element={<ProductDetails />} />
        <Route path="carrinho" element={<Cart />} />
        <Route path="pedido/:id" element={<OrderSuccess />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
