import { Link } from 'react-router-dom'
import Button from '../components/ui/Button'
import ServiceCard from '../components/ui/ServiceCard'
import { services } from '../data/services'

const Home = () => {
  const featuredServices = services.slice(0, 4)

  return (
    <>
      {/* Hero Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 border-b-4 border-white/10">
        <div className="lg:col-span-7 p-8 md:p-16 flex flex-col justify-center gap-8 relative border-b-4 lg:border-b-0 lg:border-r-4 border-white/10">
          <div
            className="absolute inset-0 opacity-[0.03] pointer-events-none"
            style={{
              backgroundImage:
                'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          />
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-1 mb-4 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
              <span className="text-xs font-mono font-bold text-white uppercase">
                Disponibles
              </span>
            </div>
            <h2 className="text-6xl md:text-8xl font-black uppercase leading-[0.85] tracking-tighter text-white mb-6">
              Tecnología
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-white">
                Soberana
              </span>
              <br />
              Cooperativa
            </h2>
            <p className="text-lg md:text-xl text-gray-400 max-w-lg font-medium border-l-4 border-primary pl-6 py-2 bg-white/5">
              Desarrollo de software con enfoque cooperativo. Soluciones tecnológicas
              construidas con principios de solidaridad y calidad.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 mt-4 relative z-10">
            <Link to="/servicios">
              <Button variant="secondary">Ver Servicios</Button>
            </Link>
            <Link to="/contacto">
              <Button variant="outline" className="flex items-center gap-2">
                <span>Contactanos</span>
                <span className="material-symbols-outlined text-xl">arrow_forward</span>
              </Button>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5 relative bg-[#2a2430] min-h-[400px] overflow-hidden flex items-center justify-center group">
          <div
            className="absolute inset-0 opacity-20"
            style={{
              background: 'radial-gradient(circle at 50% 50%, #854abf 0%, transparent 50%)',
            }}
          />
          <div className="relative w-64 h-80 md:w-80 md:h-96 bg-gray-800 rotate-[-4deg] border-4 border-white transition-transform duration-500 group-hover:rotate-0 shadow-neo z-10">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400"
              alt="Equipo de trabajo cooperativo"
              className="w-full h-full object-cover grayscale contrast-125 hover:grayscale-0 transition-all duration-500"
            />
          </div>

          <div className="absolute bottom-10 right-10 z-20 hidden md:flex items-center justify-center">
            <div className="relative w-32 h-32 animate-[spin_10s_linear_infinite]">
              <svg className="w-full h-full fill-primary text-white" viewBox="0 0 100 100">
                <path
                  d="M 50 50 m -37 0 a 37 37 0 1 1 74 0 a 37 37 0 1 1 -74 0"
                  fill="transparent"
                  id="curve"
                />
                <text fontFamily="Manrope" fontSize="12" fontWeight="900" letterSpacing="2">
                  <textPath fill="currentColor" href="#curve" startOffset="0%">
                    COOPERATIVA * MARTÍN FIERRO *
                  </textPath>
                </text>
              </svg>
            </div>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="material-symbols-outlined text-4xl text-white">bolt</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tech Stack Banner */}
      <div className="border-b-4 border-white/10 bg-primary overflow-hidden py-4">
        <div className="flex gap-8 items-center whitespace-nowrap">
          <div className="flex gap-4 px-4 overflow-x-auto no-scrollbar justify-between w-full md:justify-center">
            {['React', 'Node.js', 'Python', 'AWS', 'PostgreSQL', 'Docker'].map((tech, idx) => (
              <span
                key={idx}
                className="text-2xl font-black uppercase text-white tracking-widest flex items-center gap-4"
              >
                {tech} <span className="text-black/30 text-lg">*</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Services */}
      <div className="p-6 md:p-10">
        <div className="flex justify-between items-end mb-10">
          <h3 className="text-4xl font-black uppercase text-white tracking-tighter">
            Servicios
            <br />
            Destacados
          </h3>
          <Link to="/servicios" className="text-sm font-mono text-primary hover:underline">
            Ver todos →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="p-6 md:p-10 bg-sidebar-dark border-t-4 border-white/10">
        <div className="p-8 bg-primary text-white border-4 border-white/20 relative overflow-hidden group cursor-pointer">
          <div className="absolute inset-0 bg-black translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          <div className="relative z-10 text-center">
            <p className="font-bold uppercase tracking-wider text-sm mb-2 opacity-80">
              ¿Tenés un proyecto?
            </p>
            <h4 className="text-4xl font-black uppercase leading-none mb-4">
              Trabajemos Juntos
            </h4>
            <Link to="/contacto">
              <Button variant="secondary">Contactanos</Button>
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}

export default Home
