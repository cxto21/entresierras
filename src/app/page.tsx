import Image from "next/image";

/* ─── Data ──────────────────────────────────────────────────────────────────── */

const zones = [
  {
    name: "Unquillo",
    desc: "Pintoresco pueblo serrano a tan solo 20 km de Córdoba Capital, rodeado de bosques nativos y arroyos.",
    icon: "🌲",
  },
  {
    name: "Mendiolaza",
    desc: "Barrios tranquilos con vistas panorámicas a las sierras chicas y excelente conectividad vial.",
    icon: "⛰️",
  },
  {
    name: "Villa Allende",
    desc: "Ciudad residencial moderna con clubes de campo, colegios de primer nivel y amplia infraestructura.",
    icon: "🏘️",
  },
  {
    name: "Río Ceballos",
    desc: "Naturaleza desbordante, el río, cascadas y un ambiente ideal para vivir en contacto con la montaña.",
    icon: "🏞️",
  },
  {
    name: "Cabaña",
    desc: "Zona exclusiva con grandes terrenos para construir tu refugio soñado en plena sierra cordobesa.",
    icon: "🏡",
  },
];

const properties = [
  {
    title: "Casa en Unquillo",
    type: "Venta",
    beds: 3,
    baths: 2,
    m2: 180,
    price: "USD 95.000",
    tag: "Destacada",
    bg: "from-green-200/60 to-amber-100/60",
  },
  {
    title: "Terreno en Río Ceballos",
    type: "Venta",
    beds: 0,
    baths: 0,
    m2: 1200,
    price: "USD 45.000",
    tag: "Nuevo",
    bg: "from-sky-200/60 to-green-100/60",
  },
  {
    title: "Cabaña en Mendiolaza",
    type: "Alquiler",
    beds: 2,
    baths: 1,
    m2: 90,
    price: "$280.000/mes",
    tag: "Disponible",
    bg: "from-amber-200/60 to-orange-100/60",
  },
  {
    title: "Dúplex en Villa Allende",
    type: "Venta",
    beds: 4,
    baths: 3,
    m2: 240,
    price: "USD 130.000",
    tag: "Exclusiva",
    bg: "from-emerald-200/60 to-teal-100/60",
  },
];

const services = [
  {
    icon: "🏠",
    title: "Compra & Venta",
    desc: "Acompañamos todo el proceso, desde la tasación hasta la firma de escritura.",
  },
  {
    icon: "🔑",
    title: "Alquileres",
    desc: "Gestionamos contratos, garantías y administración de propiedades.",
  },
  {
    icon: "📋",
    title: "Tasaciones",
    desc: "Valuaciones profesionales con conocimiento profundo del mercado serrano.",
  },
  {
    icon: "⚖️",
    title: "Asesoría Legal",
    desc: "Escrituras, boletos y toda la documentación respaldada por profesionales.",
  },
];

/* ─── Components ─────────────────────────────────────────────────────────────── */

function Navbar() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-white/90 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-6 h-[72px] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Image
            src="https://lh3.googleusercontent.com/p/AF1QipNmZp6iHSDLL-0YPpmRrdLNfR7WughsPyVxnD6a=w600-h650-p-k-no"
            alt="Entre Sierras Logo"
            width={48}
            height={48}
            className="rounded-full object-cover"
            unoptimized
          />
          <div className="leading-tight">
            <p
              className="text-lg font-bold text-[#3a6b35]"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Entre Sierras
            </p>
            <p className="text-[10px] text-[#8b6343] tracking-widest uppercase">
              Inmobiliaria Cordobesa
            </p>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-700">
          <a href="#nosotros" className="hover:text-[#3a6b35] transition-colors">
            Nosotros
          </a>
          <a href="#zonas" className="hover:text-[#3a6b35] transition-colors">
            Zonas
          </a>
          <a href="#propiedades" className="hover:text-[#3a6b35] transition-colors">
            Propiedades
          </a>
          <a href="#servicios" className="hover:text-[#3a6b35] transition-colors">
            Servicios
          </a>
          <a
            href="#contacto"
            className="px-5 py-2 bg-[#3a6b35] text-white rounded-full hover:bg-[#2a4f28] transition-colors"
          >
            Contacto
          </a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-[72px]">
      <div className="absolute inset-0 bg-gradient-to-br from-[#d6e8f0] via-[#e8f0d6] to-[#f5f0e8]" />

      <svg
        className="absolute bottom-0 inset-x-0 w-full"
        viewBox="0 0 1440 300"
        preserveAspectRatio="none"
        aria-hidden
      >
        <path
          d="M0,200 C200,80 400,260 600,180 C800,100 1000,280 1200,160 C1350,80 1440,200 1440,200 L1440,300 L0,300 Z"
          fill="#3a6b35"
          opacity="0.12"
        />
        <path
          d="M0,240 C300,130 500,300 750,210 C950,140 1150,290 1440,220 L1440,300 L0,300 Z"
          fill="#3a6b35"
          opacity="0.22"
        />
        <path
          d="M0,268 C400,178 700,308 1000,248 C1200,198 1350,268 1440,258 L1440,300 L0,300 Z"
          fill="#3a6b35"
          opacity="0.5"
        />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 flex flex-col md:flex-row items-center gap-16">
        <div className="flex-1 text-center md:text-left">
          <span className="inline-block mb-5 text-xs font-semibold tracking-widest uppercase text-[#8b6343] bg-[#e8dcc8] px-4 py-1.5 rounded-full">
            Inmobiliaria Cordobesa
          </span>
          <h1
            className="text-5xl md:text-7xl font-bold text-[#2a4f28] leading-tight mb-6"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Tu hogar,
            <br />
            <span className="text-[#3a6b35]">entre las sierras</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-xl mb-10 mx-auto md:mx-0">
            Encontrá tu propiedad ideal en Unquillo, Mendiolaza, Villa Allende,
            Río Ceballos y Cabaña. Más de una década ayudando familias a vivir
            la sierra cordobesa.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a
              href="#propiedades"
              className="px-8 py-4 bg-[#3a6b35] text-white font-semibold rounded-full hover:bg-[#2a4f28] transition-colors shadow-lg text-center"
            >
              Ver Propiedades
            </a>
            <a
              href="#contacto"
              className="px-8 py-4 border-2 border-[#3a6b35] text-[#3a6b35] font-semibold rounded-full hover:bg-[#3a6b35] hover:text-white transition-colors text-center"
            >
              Consultar Ahora
            </a>
          </div>
        </div>

        <div className="flex-shrink-0 flex flex-col items-center gap-4">
          <div className="w-56 h-56 md:w-72 md:h-72 rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-white">
            <Image
              src="https://lh3.googleusercontent.com/p/AF1QipNmZp6iHSDLL-0YPpmRrdLNfR7WughsPyVxnD6a=w600-h650-p-k-no"
              alt="Entre Sierras"
              width={300}
              height={300}
              className="object-cover w-full h-full"
              unoptimized
              priority
            />
          </div>
          <div className="text-center">
            <p
              className="text-2xl font-bold text-[#3a6b35]"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Entre Sierras
            </p>
            <p className="text-xs text-[#8b6343] tracking-widest uppercase">
              Inmobiliaria Cordobesa
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="bg-[#3a6b35] py-14">
      <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
        {[
          { value: "+200", label: "Propiedades vendidas" },
          { value: "5", label: "Zonas cubiertas" },
          { value: "+10", label: "Años de experiencia" },
          { value: "100%", label: "Clientes satisfechos" },
        ].map((stat) => (
          <div key={stat.label}>
            <p
              className="text-4xl font-bold"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              {stat.value}
            </p>
            <p className="text-xs mt-2 text-green-200 uppercase tracking-wider">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="nosotros" className="py-24 bg-[#f5f0e8]">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center gap-16">
        <div className="flex-1 relative">
          <div className="w-full aspect-[4/3] rounded-3xl overflow-hidden bg-gradient-to-br from-[#3a6b35]/20 to-[#8b6343]/20 flex items-center justify-center shadow-xl">
            <div className="text-center p-8">
              <span className="text-8xl">🏔️</span>
              <p className="mt-4 text-[#3a6b35] font-semibold text-lg">
                Sierras Chicas de Córdoba
              </p>
            </div>
          </div>
          <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-5 text-center">
            <p
              className="text-3xl font-bold text-[#3a6b35]"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              +10
            </p>
            <p className="text-xs text-gray-500 uppercase tracking-wide">
              años en el mercado
            </p>
          </div>
        </div>

        <div className="flex-1">
          <span className="text-xs font-semibold tracking-widest uppercase text-[#8b6343]">
            Quiénes somos
          </span>
          <h2
            className="mt-2 text-4xl md:text-5xl font-bold text-[#2a4f28] leading-tight mb-6"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Nacidos y criados
            <br />
            en las sierras
          </h2>
          <p className="text-gray-600 text-lg mb-4 leading-relaxed">
            <strong>Entre Sierras</strong> es una inmobiliaria con raíces
            profundas en las Sierras Chicas de Córdoba. Desde nuestras oficinas
            en <strong>Unquillo</strong>, trabajamos con pasión para conectar
            personas con el espacio que soñaron.
          </p>
          <p className="text-gray-600 text-lg mb-8 leading-relaxed">
            Conocemos cada barrio, cada ladera y cada río de la zona. Eso nos
            permite ofrecer un asesoramiento honesto, personalizado y con el
            conocimiento local que ninguna plataforma digital puede reemplazar.
          </p>
          <address className="not-italic bg-[#e8dcc8] rounded-2xl p-5 flex items-start gap-3">
            <span className="text-2xl mt-0.5">📍</span>
            <div>
              <p className="font-semibold text-[#3a6b35]">Nuestra Dirección</p>
              <p className="text-gray-700 text-sm mt-1">
                Fragata Libertad, Pasaje Privado esquina
                <br />
                X5109 Unquillo, Córdoba, Argentina
              </p>
            </div>
          </address>
        </div>
      </div>
    </section>
  );
}

function Zones() {
  return (
    <section id="zonas" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="text-xs font-semibold tracking-widest uppercase text-[#8b6343]">
            Dónde trabajamos
          </span>
          <h2
            className="mt-2 text-4xl md:text-5xl font-bold text-[#2a4f28]"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Nuestras Zonas
          </h2>
          <p className="mt-4 text-gray-500 max-w-xl mx-auto">
            Operamos en los rincones más hermosos de las Sierras Chicas
            cordobesas.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {zones.map((zone) => (
            <div
              key={zone.name}
              className="group bg-[#f5f0e8] rounded-2xl p-8 hover:bg-[#3a6b35] transition-colors duration-300 cursor-default"
            >
              <span className="text-4xl block mb-4">{zone.icon}</span>
              <h3
                className="text-2xl font-bold text-[#3a6b35] group-hover:text-white mb-3 transition-colors"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                {zone.name}
              </h3>
              <p className="text-gray-600 group-hover:text-green-100 text-sm leading-relaxed transition-colors">
                {zone.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Properties() {
  return (
    <section id="propiedades" className="py-24 bg-[#f5f0e8]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="text-xs font-semibold tracking-widest uppercase text-[#8b6343]">
            Nuestro Portafolio
          </span>
          <h2
            className="mt-2 text-4xl md:text-5xl font-bold text-[#2a4f28]"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Propiedades Destacadas
          </h2>
          <p className="mt-4 text-gray-500 max-w-xl mx-auto">
            Una selección de lo mejor disponible en las sierras cordobesas.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {properties.map((p) => (
            <div
              key={p.title}
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow"
            >
              <div
                className={`h-44 bg-gradient-to-br ${p.bg} flex items-center justify-center relative`}
              >
                <span className="text-6xl">🏡</span>
                <span className="absolute top-3 right-3 text-xs font-bold bg-[#3a6b35] text-white px-3 py-1 rounded-full">
                  {p.tag}
                </span>
                <span className="absolute top-3 left-3 text-xs font-semibold bg-white text-[#3a6b35] px-3 py-1 rounded-full border border-[#3a6b35]">
                  {p.type}
                </span>
              </div>
              <div className="p-5">
                <h3
                  className="font-bold text-[#2a4f28] text-lg mb-1"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {p.title}
                </h3>
                <div className="flex flex-wrap gap-2 text-xs text-gray-500 mt-2 mb-4">
                  {p.beds > 0 && <span>🛏 {p.beds} dorm.</span>}
                  {p.baths > 0 && <span>🚿 {p.baths} baños</span>}
                  <span>📐 {p.m2} m²</span>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-[#3a6b35] font-bold text-sm">{p.price}</p>
                  <a
                    href="#contacto"
                    className="text-xs bg-[#e8dcc8] hover:bg-[#3a6b35] hover:text-white text-[#8b6343] px-3 py-1.5 rounded-full transition-colors"
                  >
                    Consultar
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="#contacto"
            className="inline-block px-10 py-4 bg-[#3a6b35] text-white font-semibold rounded-full hover:bg-[#2a4f28] transition-colors shadow-lg"
          >
            Ver todas las propiedades
          </a>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="servicios" className="py-24 bg-[#2a4f28] text-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="text-xs font-semibold tracking-widest uppercase text-green-300">
            Lo que hacemos
          </span>
          <h2
            className="mt-2 text-4xl md:text-5xl font-bold text-white"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Nuestros Servicios
          </h2>
          <p className="mt-4 text-green-200 max-w-xl mx-auto">
            Todo lo que necesitás para comprar, vender o alquilar en las sierras
            de Córdoba.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s) => (
            <div
              key={s.title}
              className="bg-white/10 border border-white/20 rounded-2xl p-7 hover:bg-white/20 transition-colors"
            >
              <span className="text-4xl block mb-4">{s.icon}</span>
              <h3
                className="text-xl font-bold mb-2"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                {s.title}
              </h3>
              <p className="text-green-200 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contacto" className="py-24 bg-[#f5f0e8]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="text-xs font-semibold tracking-widest uppercase text-[#8b6343]">
            Hablemos
          </span>
          <h2
            className="mt-2 text-4xl md:text-5xl font-bold text-[#2a4f28]"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Contactanos
          </h2>
          <p className="mt-4 text-gray-500 max-w-xl mx-auto">
            Estamos a tu disposición para asesorarte en la compra, venta o
            alquiler de tu propiedad en las sierras.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-5">
            <div className="bg-white rounded-2xl p-6 shadow-sm flex items-start gap-4">
              <span className="text-3xl">📍</span>
              <div>
                <p className="font-bold text-[#2a4f28]">Dirección</p>
                <p className="text-gray-600 text-sm mt-1">
                  Fragata Libertad, Pasaje Privado esquina
                  <br />
                  X5109 Unquillo, Córdoba, Argentina
                </p>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-sm flex items-start gap-4">
              <span className="text-3xl">📞</span>
              <div>
                <p className="font-bold text-[#2a4f28]">Teléfono / WhatsApp</p>
                <p className="text-gray-600 text-sm mt-1">
                  Escribinos y te respondemos a la brevedad
                </p>
                <a
                  href="https://wa.me/54"
                  className="inline-block mt-2 text-sm bg-green-500 hover:bg-green-600 text-white px-4 py-1.5 rounded-full transition-colors"
                >
                  Abrir WhatsApp
                </a>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-sm flex items-start gap-4">
              <span className="text-3xl">🕐</span>
              <div>
                <p className="font-bold text-[#2a4f28]">Horarios</p>
                <p className="text-gray-600 text-sm mt-1">
                  Lunes a Viernes: 9:00 — 18:00 hs
                  <br />
                  Sábados: 9:00 — 13:00 hs
                </p>
              </div>
            </div>
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
              <iframe
                title="Ubicación Entre Sierras Unquillo"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3402.0!2d-64.324!3d-31.229!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDEzJzQ0LjQiUyA2NMKwMTknMjYuNCJX!5e0!3m2!1ses!2sar!4v1"
                width="100%"
                height="220"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <form className="bg-white rounded-3xl shadow-sm p-8 space-y-5">
            <h3
              className="text-2xl font-bold text-[#2a4f28] mb-2"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Envianos tu consulta
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nombre
                </label>
                <input
                  type="text"
                  placeholder="Tu nombre"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#3a6b35] focus:ring-2 focus:ring-[#3a6b35]/20 transition"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Teléfono
                </label>
                <input
                  type="tel"
                  placeholder="Tu teléfono"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#3a6b35] focus:ring-2 focus:ring-[#3a6b35]/20 transition"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                placeholder="tu@email.com"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#3a6b35] focus:ring-2 focus:ring-[#3a6b35]/20 transition"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                ¿Qué buscás?
              </label>
              <select className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#3a6b35] focus:ring-2 focus:ring-[#3a6b35]/20 transition text-gray-600">
                <option value="">Seleccioná una opción</option>
                <option>Comprar una propiedad</option>
                <option>Vender mi propiedad</option>
                <option>Alquilar una propiedad</option>
                <option>Tasación</option>
                <option>Otro</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Mensaje
              </label>
              <textarea
                rows={4}
                placeholder="Contanos más sobre lo que necesitás..."
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#3a6b35] focus:ring-2 focus:ring-[#3a6b35]/20 transition resize-none"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-[#3a6b35] hover:bg-[#2a4f28] text-white font-semibold py-4 rounded-xl transition-colors shadow-lg"
            >
              Enviar Consulta
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#1e3a1a] text-white py-14">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-10 md:gap-0 md:justify-between mb-10">
          <div className="flex flex-col items-center md:items-start gap-3">
            <div className="flex items-center gap-3">
              <Image
                src="https://lh3.googleusercontent.com/p/AF1QipNmZp6iHSDLL-0YPpmRrdLNfR7WughsPyVxnD6a=w600-h650-p-k-no"
                alt="Entre Sierras"
                width={44}
                height={44}
                className="rounded-full object-cover"
                unoptimized
              />
              <div>
                <p
                  className="text-lg font-bold"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  Entre Sierras
                </p>
                <p className="text-[10px] text-green-300 tracking-widest uppercase">
                  Inmobiliaria Cordobesa
                </p>
              </div>
            </div>
            <p className="text-green-300 text-sm max-w-xs text-center md:text-left">
              Tu aliado inmobiliario en las Sierras Chicas de Córdoba.
            </p>
          </div>

          <div>
            <p className="font-semibold text-green-300 uppercase text-xs tracking-widest mb-3">
              Zonas
            </p>
            <ul className="space-y-1.5 text-sm text-gray-300">
              {zones.map((z) => (
                <li key={z.name}>{z.name}</li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-semibold text-green-300 uppercase text-xs tracking-widest mb-3">
              Servicios
            </p>
            <ul className="space-y-1.5 text-sm text-gray-300">
              <li>Compra &amp; Venta</li>
              <li>Alquileres</li>
              <li>Tasaciones</li>
              <li>Asesoría Legal</li>
            </ul>
          </div>

          <address className="not-italic">
            <p className="font-semibold text-green-300 uppercase text-xs tracking-widest mb-3">
              Contacto
            </p>
            <div className="text-sm text-gray-300 space-y-1.5">
              <p>Fragata Libertad, Pje. Privado esquina</p>
              <p>X5109 Unquillo, Córdoba</p>
            </div>
          </address>
        </div>

        <div className="border-t border-white/10 pt-6 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} Entre Sierras — Inmobiliaria Cordobesa.
          Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}

/* ─── Page ───────────────────────────────────────────────────────────────────── */

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <About />
        <Zones />
        <Properties />
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
