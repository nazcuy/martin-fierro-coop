import ServiceCard from '../components/ui/ServiceCard'
import { services } from '../data/services'

const Services = () => {
  return (
    <div className="p-6 md:p-10">
      <div className="mb-10">
        <h2 className="text-5xl font-black uppercase text-white tracking-tighter mb-4">
          Nuestros<br />
          <span className="text-primary">Servicios</span>
        </h2>
        <p className="text-gray-400 max-w-xl border-l-4 border-primary pl-4">
          Soluciones tecnológicas desarrolladas con principios cooperativos. 
          Calidad, transparencia y compromiso en cada proyecto.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map(service => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </div>
  )
}

export default Services
