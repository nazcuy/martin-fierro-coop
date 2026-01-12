const About = () => {
  const values = [
    { title: 'Cooperativismo', desc: 'Trabajamos bajo principios de economía solidaria y horizontal.' },
    { title: 'Soberanía Tecnológica', desc: 'Desarrollamos software libre y promovemos la independencia digital.' },
    { title: 'Calidad', desc: 'Comprometidos con las mejores prácticas de desarrollo.' },
    { title: 'Transparencia', desc: 'Comunicación abierta y honesta en cada proyecto.' },
  ]

  return (
    <div className="p-6 md:p-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Info */}
        <div>
          <h2 className="text-5xl font-black uppercase text-white tracking-tighter mb-6">
            Sobre<br />
            <span className="text-primary">Nosotros</span>
          </h2>
          <div className="space-y-4 text-gray-400">
            <p className="border-l-4 border-primary pl-4 bg-white/5 py-2">
              Somos una cooperativa de trabajo tecnológico fundada en Argentina. 
              Nuestro nombre rinde homenaje al icónico poema gauchesco, símbolo 
              de resistencia y dignidad.
            </p>
            <p>
              Creemos en la tecnología como herramienta de transformación social. 
              Desarrollamos soluciones de software con compromiso ético y enfoque 
              en la calidad.
            </p>
            <p>
              Nuestro equipo está formado por profesionales apasionados que trabajan 
              de manera horizontal, compartiendo conocimiento y creciendo juntos.
            </p>
          </div>
        </div>

        {/* Values */}
        <div className="bg-sidebar-dark p-6 border-4 border-white/10">
          <h3 className="text-2xl font-black uppercase text-white mb-6">
            Nuestros Valores
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {values.map((val, idx) => (
              <div key={idx} className="p-4 border-2 border-white/10 hover:border-primary transition-colors">
                <h4 className="font-bold text-white uppercase mb-2">{val.title}</h4>
                <p className="text-sm text-gray-400">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="mt-16">
        <h3 className="text-3xl font-black uppercase text-white mb-8">
          Nuestra <span className="text-primary">Historia</span>
        </h3>
        <div className="flex flex-col gap-6">
          {[
            { year: '2024', title: 'Expansión', desc: 'Nuevos servicios de infraestructura cloud.' },
            { year: '2023', title: 'Consolidación', desc: 'Primeros clientes internacionales.' },
            { year: '2022', title: 'Fundación', desc: 'Nace Cooperativa Martín Fierro.' },
          ].map((item, idx) => (
            <div key={idx} className="relative pl-6 pb-6 border-l-4 border-primary">
              <span className="absolute -left-[14px] top-0 flex h-6 w-6 items-center justify-center rounded-full bg-white border-4 border-primary"></span>
              <div className="flex flex-col gap-2">
                <span className="text-4xl font-black text-white/20 leading-none">{item.year}</span>
                <h4 className="text-xl font-bold text-white uppercase">{item.title}</h4>
                <p className="text-sm text-gray-400">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default About
