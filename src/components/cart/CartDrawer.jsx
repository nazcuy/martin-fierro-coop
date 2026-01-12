import { useCart } from '../../context/CartContext'
import { useNavigate } from 'react-router-dom'
import CartItem from './CartItem'
import Button from '../ui/Button'

const CartDrawer = () => {
  const { cart, isOpen, setIsOpen, totalItems, totalPrice, clearCart } = useCart()
  const navigate = useNavigate()

  const handleCheckout = () => {
    setIsOpen(false)
    navigate('/checkout')
  }

  if (!isOpen) return null

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/60 z-40"
        onClick={() => setIsOpen(false)}
      />

      {/* Drawer */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-background-dark border-l-4 border-primary z-50 flex flex-col">
        {/* Header */}
        <div className="p-6 border-b-4 border-white/10 flex justify-between items-center">
          <div>
            <h3 className="text-2xl font-black text-white uppercase">Carrito</h3>
            <p className="text-sm text-gray-400 font-mono">{totalItems} item(s)</p>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="w-10 h-10 border-2 border-white/20 text-white hover:bg-white/10 flex items-center justify-center text-2xl"
          >
            &times;
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto">
          {cart.length === 0 ? (
            <div className="p-8 text-center">
              <span className="material-symbols-outlined text-6xl text-white/20">shopping_cart</span>
              <p className="text-gray-400 mt-4">Tu carrito está vacío</p>
            </div>
          ) : (
            cart.map(item => <CartItem key={item.id} item={item} />)
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="p-6 border-t-4 border-white/10 bg-sidebar-dark">
            <div className="flex justify-between items-center mb-4">
              <span className="text-white uppercase font-bold">Total</span>
              <span className="text-3xl font-black text-primary">${totalPrice.toLocaleString()}</span>
            </div>
            
            <Button onClick={handleCheckout} variant="secondary" className="w-full mb-2">
              Proceder al Checkout
            </Button>
            
            <button
              onClick={clearCart}
              className="w-full text-sm text-red-500 hover:text-red-400 uppercase font-bold py-2"
            >
              Vaciar Carrito
            </button>
          </div>
        )}
      </div>
    </>
  )
}

export default CartDrawer
