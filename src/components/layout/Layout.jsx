import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import CartDrawer from '../cart/CartDrawer'

const Layout = () => {
  return (
    <div className="max-w-[1400px] mx-auto min-h-screen border-x-4 border-white/10 flex flex-col relative bg-background-dark">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <CartDrawer />
    </div>
  )
}

export default Layout
