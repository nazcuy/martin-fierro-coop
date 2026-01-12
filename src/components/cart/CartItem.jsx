import { useCart } from '../../context/CartContext'

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart()

  return (
    <div className="flex gap-4 p-4 border-b border-white/10">
      <img
        src={item.image}
        alt={item.name}
        className="w-20 h-20 object-cover border border-white/20"
      />
      
      <div className="flex-1">
        <h4 className="font-bold text-white uppercase text-sm">{item.name}</h4>
        <p className="text-primary font-mono text-lg">${item.price}</p>
        
        <div className="flex items-center gap-2 mt-2">
          <button
            onClick={() => updateQuantity(item.id, item.qty - 1)}
            className="w-8 h-8 border border-white/20 text-white hover:bg-white/10 flex items-center justify-center"
          >
            -
          </button>
          <span className="text-white font-mono w-8 text-center">{item.qty}</span>
          <button
            onClick={() => updateQuantity(item.id, item.qty + 1)}
            className="w-8 h-8 border border-white/20 text-white hover:bg-white/10 flex items-center justify-center"
          >
            +
          </button>
          <button
            onClick={() => removeFromCart(item.id)}
            className="ml-auto text-red-500 hover:text-red-400 text-sm uppercase font-bold"
          >
            Eliminar
          </button>
        </div>
      </div>
    </div>
  )
}

export default CartItem
