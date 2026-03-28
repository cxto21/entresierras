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
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Image
            src="https://lh3.googleusercontent.com/p/AF1QipNmZp6iHSDLL-0YPpmRrdLNfR7WughsPyVxnD6a=w600-h650-p-k-no"
            alt="Entre Sierras Logo"
            width={83}
            height={83}
            className="rounded-full object-cover"
            unoptimized
          />
          <div className="leading-tight">
            <p
              className="text-xl font-bold text-[#3a6b35]"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Entre Sierras
            </p>
            <p className="text-xs text-[#8b6343] tracking-widest uppercase">
              Inmobiliaria Cordobesa
            </p>
            <p className="text-[10px] text-gray-900 tracking-wide font-bold">MP. 1243</p>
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
            Encontrá tu propiedad ideal en Unquillo, Mendiolaza, Villa Allende
            y Río Ceballos. Más de una década ayudando familias a vivir la
            sierra cordobesa.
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
          <div className="w-56 h-56 md:w-72 md:h-72 rounded-full overflow-hidden shadow-2xl">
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
            <p className="text-xs text-gray-500 font-bold mt-0.5">MP. 1243</p>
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
      <div className="max-w-4xl mx-auto px-6 text-center">
        <span className="text-xs font-semibold tracking-widest uppercase text-[#8b6343]">
          Nuestro Portafolio
        </span>
        <h2
          className="mt-2 text-4xl md:text-5xl font-bold text-[#2a4f28]"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Propiedades Disponibles
        </h2>
        <p className="mt-4 text-gray-500 max-w-xl mx-auto">
          Explorá todas nuestras propiedades en las sierras cordobesas: casas,
          terrenos, cabañas y más en Unquillo, Mendiolaza, Villa Allende y Río
          Ceballos.
        </p>

        <div className="mt-12 bg-white rounded-3xl shadow-lg p-10 flex flex-col items-center gap-6">
          <span className="text-7xl">🏡</span>
          <p className="text-gray-600 text-lg max-w-lg">
            Tenemos un amplio catálogo actualizado en ZonaProp con todas
            nuestras publicaciones vigentes.
          </p>
          <a
            href="https://www.zonaprop.com.ar/inmobiliarias/fernando-del-corro-inmobiliaria_30712099-inmuebles.html"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-10 py-4 bg-[#3a6b35] text-white font-semibold rounded-full hover:bg-[#2a4f28] transition-colors shadow-lg text-lg"
          >
            Ver propiedades en ZonaProp
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
            <span className="text-3xl">💬</span>
            <div>
              <p className="font-bold text-[#2a4f28]">WhatsApp</p>
              <p className="text-gray-600 text-sm mt-1">
                Escribinos y te respondemos a la brevedad
              </p>
              <a
                href="https://wa.me/5493517873780"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-3 text-sm bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-full transition-colors font-medium"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                +54 9 351 787-3780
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
        </div>

        <div className="mt-6 bg-white rounded-2xl overflow-hidden shadow-sm">
          <iframe
            title="Ubicación Entre Sierras Unquillo"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3402.0!2d-64.324!3d-31.229!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDEzJzQ0LjQiUyA2NMKwMTknMjYuNCJX!5e0!3m2!1ses!2sar!4v1"
            width="100%"
            height="280"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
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

        <div className="border-t border-white/10 pt-6 text-center text-xs text-gray-500 space-y-1">
          <p>© {new Date().getFullYear()} Entre Sierras — Inmobiliaria Cordobesa. Todos los derechos reservados.</p>
          <p>
            Desarrollado por{" "}
            <a
              href="https://naiamstudio.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-400 hover:text-white transition-colors"
            >
              Naiam Studio
            </a>
          </p>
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
