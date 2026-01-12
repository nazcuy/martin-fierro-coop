import { useState } from 'react'
import Button from '../components/ui/Button'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Mensaje enviado! Te contactaremos pronto.')
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <div className="p-6 md:p-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Form */}
        <div>
          <h2 className="text-5xl font-black uppercase text-white tracking-tighter mb-6">
            Contacto
          </h2>
          <p className="text-gray-400 mb-8 border-l-4 border-primary pl-4">
            ¿Tenés un proyecto en mente? Contanos y trabajemos juntos.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-white uppercase text-sm font-bold mb-2">
                Nombre
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="w-full bg-card-dark border-2 border-white/20 text-white px-4 py-3 focus:border-primary focus:outline-none"
                placeholder="Tu nombre"
              />
            </div>
            <div>
              <label className="block text-white uppercase text-sm font-bold mb-2">
                Email
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="w-full bg-card-dark border-2 border-white/20 text-white px-4 py-3 focus:border-primary focus:outline-none"
                placeholder="tu@email.com"
              />
            </div>
            <div>
              <label className="block text-white uppercase text-sm font-bold mb-2">
                Mensaje
              </label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
                rows={5}
                className="w-full bg-card-dark border-2 border-white/20 text-white px-4 py-3 focus:border-primary focus:outline-none resize-none"
                placeholder="Contanos sobre tu proyecto..."
              />
            </div>
            <Button type="submit" variant="secondary" className="w-full">
              Enviar Mensaje
            </Button>
          </form>
        </div>

        {/* Info */}
        <div className="bg-sidebar-dark p-8 border-4 border-white/10 h-fit">
          <h3 className="text-2xl font-black uppercase text-white mb-6">
            Información
          </h3>
          
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <span className="material-symbols-outlined text-primary text-2xl">location_on</span>
              <div>
                <h4 className="text-white font-bold uppercase">Ubicación</h4>
                <p className="text-gray-400">Buenos Aires, Argentina</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <span className="material-symbols-outlined text-primary text-2xl">mail</span>
              <div>
                <h4 className="text-white font-bold uppercase">Email</h4>
                <p className="text-gray-400">hola@martinfierro.coop</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <span className="material-symbols-outlined text-primary text-2xl">schedule</span>
              <div>
                <h4 className="text-white font-bold uppercase">Horario</h4>
                <p className="text-gray-400">Lun - Vie: 9:00 - 18:00</p>
              </div>
            </div>
          </div>

          <div className="mt-8 p-4 bg-primary/20 border-2 border-primary">
            <p className="text-white text-sm">
              <strong>Respuesta en 24hs.</strong> Nos pondremos en contacto lo antes posible.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
