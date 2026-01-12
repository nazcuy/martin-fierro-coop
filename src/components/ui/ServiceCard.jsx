import Badge from './Badge'
import Button from './Button'
import { useCart } from '../../context/CartContext'

const ServiceCard = ({ service }) => {
  const { addToCart } = useCart()

  return (
    <div className="group relative bg-card-dark border-2 border-white/10 p-4 hover:border-primary transition-colors">
      <div className="w-full aspect-video bg-gray-700 mb-4 overflow-hidden border border-white/5 relative">
        <img
          src={service.image}
          alt={service.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-2 right-2 bg-black text-white text-xs font-bold px-2 py-1 uppercase">
          {service.category}
        </div>
      </div>
      
      <h4 className="text-xl font-bold text-white uppercase mb-1 group-hover:text-primary transition-colors">
        {service.name}
      </h4>
      
      <p className="text-sm text-gray-400 font-mono mb-4 line-clamp-2">
        {service.description}
      </p>
      
      <div className="flex gap-2 flex-wrap mb-4">
        {service.tags.map((tag, idx) => (
          <Badge key={idx}>{tag}</Badge>
        ))}
      </div>
      
      <div className="flex justify-between items-center border-t border-white/10 pt-4">
        <span className="text-2xl font-black text-white">${service.price}</span>
        <Button onClick={() => addToCart(service)} variant="primary" className="text-xs px-4 py-2">
          Agregar
        </Button>
      </div>
      
      <div className="absolute -bottom-2 -right-2 w-full h-full border-2 border-white/10 -z-10 group-hover:bg-primary group-hover:border-primary transition-all"></div>
    </div>
  )
}

export default ServiceCard
