import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import Button from '../ui/Button'

const Navbar = () => {
  const { totalItems, setIsOpen } = useCart()

  return (
    <header className="border-b-4 border-white/10 p-6 flex flex-col md:flex-row items-center justify-between gap-6 bg-background-dark relative z-20">
      <Link to="/" className="flex items-center gap-3">
        <div className="w-12 h-12 bg-white text-black flex items-center justify-center border-2 border-transparent font-black text-2xl rotate-3 shadow-neo">
          MF
        </div>
        <div className="flex flex-col">
          <h1 className="text-3xl font-black uppercase leading-none tracking-tighter text-white">
            Martín Fierro
          </h1>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
            Cooperativa Tecnológica
          </span>
        </div>
      </Link>

      <nav className="flex items-center gap-2 md:gap-6">
        <Link
          to="/servicios"
          className="text-sm font-bold uppercase hover:text-primary transition-colors text-white"
        >
          Servicios
        </Link>
        <Link
          to="/nosotros"
          className="text-sm font-bold uppercase hover:text-primary transition-colors text-white"
        >
          Nosotros
        </Link>
        <Link
          to="/contacto"
          className="text-sm font-bold uppercase hover:text-primary transition-colors text-white"
        >
          Contacto
        </Link>

        {/* Cart Button */}
        <button
          onClick={() => setIsOpen(true)}
          className="relative flex items-center gap-2 text-white hover:text-primary transition-colors"
        >
          <span className="material-symbols-outlined text-2xl">shopping_cart</span>
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-2 w-5 h-5 bg-primary text-white text-xs font-bold rounded-full flex items-center justify-center">
              {totalItems}
            </span>
          )}
        </button>

        <Button variant="primary">
          Cotizar
        </Button>
      </nav>
    </header>
  )
}

export default Navbar
