import { useCart } from '../context/CartContext'
import { Link } from 'react-router-dom'
import Button from '../components/ui/Button'

const Checkout = () => {
  const { cart, totalPrice, clearCart } = useCart()

  const handleConfirm = () => {
    alert('¡Gracias! Tu solicitud de cotización ha sido enviada. Te contactaremos pronto.')
    clearCart()
  }

  if (cart.length === 0) {
    return (
      <div className="p-10 text-center">
        <span className="material-symbols-outlined text-8xl text-white/20">shopping_cart</span>
        <h2 className="text-3xl font-black text-white uppercase mt-4">Carrito Vacío</h2>
        <p className="text-gray-400 mt-2 mb-6">No hay servicios en tu carrito</p>
        <Link to="/servicios">
          <Button variant="secondary">Ver Servicios</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="p-6 md:p-10">
      <h2 className="text-5xl font-black uppercase text-white tracking-tighter mb-8">
        Checkout
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Items */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex gap-4 p-4 bg-card-dark border-2 border-white/10"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-24 h-24 object-cover border border-white/20"
              />
              <div className="flex-1">
                <h4 className="font-bold text-white uppercase">{item.name}</h4>
                <p className="text-sm text-gray-400">{item.description}</p>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-gray-400 font-mono">Cantidad: {item.qty}</span>
                  <span className="text-primary font-bold text-xl">
                    ${(item.price * item.qty).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="bg-sidebar-dark p-6 border-4 border-white/10 h-fit">
          <h3 className="text-2xl font-black uppercase text-white mb-6">Resumen</h3>

          <div className="space-y-4 mb-6">
            {cart.map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span className="text-gray-400">
                  {item.name} x{item.qty}
                </span>
                <span className="text-white font-mono">
                  ${(item.price * item.qty).toLocaleString()}
                </span>
              </div>
            ))}
          </div>

          <div className="border-t-2 border-white/10 pt-4">
            <div className="flex justify-between items-center mb-6">
              <span className="text-white uppercase font-bold">Total</span>
              <span className="text-4xl font-black text-primary">
                ${totalPrice.toLocaleString()}
              </span>
            </div>

            <Button onClick={handleConfirm} variant="secondary" className="w-full">
              Solicitar Cotización
            </Button>

            <p className="text-xs text-gray-500 text-center mt-4">
              Te enviaremos una propuesta detallada en 24-48hs.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Checkout
