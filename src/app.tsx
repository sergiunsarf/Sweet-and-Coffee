import { HugeiconsIcon } from "@hugeicons/react";
import {
  // Iconos:
  Coffee01Icon,
  MapPinIcon,
  StarIcon,
  ShoppingCart01Icon,
} from "@hugeicons/core-free-icons";

import React, { useEffect, useState } from "react";

function InstallPrompt() {
  const [promptEvent, setPromptEvent] = useState<any>(null);

  useEffect(() => {
    const handler = (e: any) => {
      e.preventDefault();
      setPromptEvent(e);
    };
    window.addEventListener("beforeinstallprompt", handler as any);
    return () =>
      window.removeEventListener("beforeinstallprompt", handler as any);
  }, []);

  if (!promptEvent) return null;

  return (
    <button
      className="inline-flex items-center justify-center px-4 py-2 rounded-xl font-medium shadow-soft hover:shadow-lg transition border border-white/20 bg-white/10 text-white"
      onClick={async () => {
        promptEvent.prompt();
        await promptEvent.userChoice;
        setPromptEvent(null);
      }}
      aria-label="Instalar aplicación"
    >
      Instalar app
    </button>
  );
}

export default function App() {
  const locales = [
    {
      nombre: "Sweet&Coffee — Centro",
      direccion: "Av. Libertad 123 y Colón",
      ciudad: "Guayaquil",
      href: "https://maps.google.com/?q=Av.+Libertad+123,+Guayaquil",
    },
    {
      nombre: "Sweet&Coffee — Mall Norte",
      direccion: "Local 2-15, Mall Norte",
      ciudad: "Quito",
      href: "https://maps.google.com/?q=Mall+Norte,+Quito",
    },
    {
      nombre: "Sweet&Coffee — Plaza Río",
      direccion: "Plaza Río, local 8",
      ciudad: "Cuenca",
      href: "https://maps.google.com/?q=Plaza+R%C3%ADo,+Cuenca",
    },
  ];

  const niveles = [
    {
      nombre: "Café",
      req: "0–20 ⭐",
      beneficio: "5% de descuento",
      clase: "text-[color:var(--bronze)]",
      color: "bronze",
    },
    {
      nombre: "Plata",
      req: "20–40 ⭐",
      beneficio: "10% de descuento",
      clase: "text-[color:var(--silver)]",
      color: "silver",
    },
    {
      nombre: "Oro",
      req: "40+ ⭐",
      beneficio: "15% de descuento",
      clase: "text-[color:var(--gold)]",
      color: "gold",
    },
  ];

  return (
    <>
      {/* HEADER */}
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur border-b border-slate-200">
        <nav className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <a
            href="#inicio"
            className="flex items-center gap-2"
            aria-label="Ir al inicio"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-brand-700 text-white">
              <HugeiconsIcon
                icon={Coffee01Icon}
                size={18}
                aria-hidden
                className="text-white"
              />
            </span>{" "}
            {/* Aquí cambié el icono que me trajo por defecto e integré la librería de Hugeicons que
estamos utilizando para el proyecto. */}
            <span className="font-semibold text-slate-900">Sweet & Coffee</span>
          </a>
          <ul className="hidden md:flex items-center gap-6 text-sm text-slate-700">
            <li>
              <a className="hover:text-brand-800" href="#nosotros">
                Nosotros
              </a>
            </li>
            <li>
              <a className="hover:text-brand-800" href="#ubicaciones">
                Ubicaciones
              </a>
            </li>
            <li>
              <a className="hover:text-brand-800" href="#recompensas">
                Recompensas
              </a>
            </li>
            <li>
              <a className="hover:text-brand-800" href="#carrito">
                Carrito/App
              </a>
            </li>
          </ul>
          <a
            href="#carrito"
            className="inline-flex items-center justify-center px-4 py-2 rounded-xl font-medium shadow-soft hover:shadow-lg transition bg-brand-700 text-white hover:bg-brand-800 text-sm"
          >
            Ordenar
          </a>
        </nav>
      </header>

      {/* HERO */}
      <section id="inicio" className="bg-gradient-to-b from-coffee-50 to-white">
        <div className="mx-auto max-w-6xl px-4 py-20 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-slate-900">
              Café de origen,{" "}
              <span className="text-brand-800">experiencia</span> de calidad.
            </h1>
            <p className="mt-4 text-slate-700">
              Somos una cafetería ecuatoriana: sabor consistente, atención
              rápida y un programa de recompensas que premia cada compra.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href="#recompensas"
                className="inline-flex items-center justify-center px-5 py-3 rounded-2xl font-medium shadow-soft hover:shadow-lg transition bg-brand-700 text-white hover:bg-brand-800"
              >
                Conoce Recompensas
              </a>
              <a
                href="#ubicaciones"
                className="inline-flex items-center justify-center px-5 py-3 rounded-2xl font-medium shadow-soft hover:shadow-lg transition border border-brand-700 text-brand-800 hover:bg-brand-50"
              >
                Ver Ubicaciones
              </a>
            </div>
            <div className="mt-4">
              <InstallPrompt />
            </div>
          </div>
          <div className="md:justify-self-end w-full">
            <div className="relative h-64 w-full lg:h-80 rounded-3xl shadow-soft overflow-hidden">
              {/* Inicialmente la imagen no estaba ocupando todo el ancho del sitio en el código base, ajusté esta linea para que ocupe el ancho Total */}
              <img
                src="/images/photo-1495474472287-4d71bcdd2085.avif" // <-- Ruta del archivo de foto que subí en la carpeta image
                alt="Amigos brindando con café"
                className="absolute inset-0 h-full w-full object-cover object-center z-0"
                loading="lazy"
                decoding="async"
              />

              <div className="absolute inset-0 bg-black/10 z-10" aria-hidden />

              {/* Manchitas decorativas encima de la foto */}
              <div
                className="absolute -bottom-6 -left-6 h-28 w-28 rounded-2xl bg-[color:var(--gold,#d4af37)]/80 blur-sm z-20"
                aria-hidden
              />
              <div
                className="absolute -top-6 -right-6 h-24 w-24 rounded-2xl bg-[color:var(--bronze,#cd7f32)]/90 blur-sm z-20"
                aria-hidden
              />
            </div>
          </div>
        </div>
      </section>

      {/* NOSOTROS */}
      <section id="nosotros" className="py-16">
        <div className="mx-auto max-w-6xl px-4 grid lg:grid-cols-2 gap-8 items-start">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Nosotros</h2>
            <p className="mt-2 text-slate-700">
              Seleccionamos granos de productores locales y tostamos en lotes
              pequeños para asegurar sabor y consistencia. Nuestro equipo
              trabaja con una filosofía simple: calidad, rapidez y amabilidad,
              en tiendas cómodas y accesibles.
            </p>
            <ul className="mt-4 space-y-2 text-slate-700">
              <li>• Granos de origen y tostado controlado</li>
              <li>• Empaques responsables y cadena sustentable</li>
              <li>• Atención rápida</li>
            </ul>
          </div>
          <div className="rounded-3xl p-8 bg-slate-50 border border-slate-200">
            <h3 className="font-semibold text-slate-900">
              ¿Por qué elegir nuestro café?
            </h3>
            <p className="mt-2 text-slate-700">
              Son más de 20 años disfrutando el momento, dando nuestro mejor
              esfuerzo para que cada vez que nos visites, vivas una experiencia
              única. Nuestra historia se sigue escribiendo día a día junto a ti
              y los buenos momentos que compartes con nosotros. Continuamos
              apuntando siempre hacia nuevas metas y mayores desafíos, teniendo
              como prioridad la calidad de nuestros productos y un ambiente
              agradable para nuestros clientes y colaboradores, sin olvidar
              nuestra responsabilidad social como empresa.
            </p>
          </div>
        </div>
      </section>

      {/* UBICACIONES */}
      <section id="ubicaciones" className="py-16 bg-slate-50">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-2xl font-bold text-slate-900">Ubicaciones</h2>
          <p className="text-slate-600 mt-1">
            Encuentra la tienda más cercana y visítanos hoy.
          </p>

          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {locales.map((l, i) => (
              <article
                key={i}
                className="rounded-2xl p-6 shadow-soft bg-white border border-slate-200"
              >
                <h3 className="font-semibold text-slate-900">{l.nombre}</h3>
                <p className="text-sm text-slate-600 mt-1">
                  {l.direccion} — {l.ciudad}
                </p>
                <a
                  className="mt-3 inline-flex items-center justify-center px-4 py-2 rounded-xl font-medium shadow-soft hover:shadow-lg transition border border-brand-700 text-brand-800 hover:bg-brand-50 text-sm"
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  Ver mapa
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* RECOMPENSAS */}
      <section id="recompensas" className="py-16">
        <div className="mx-auto max-w-6xl px-4 grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Recompensas: gana ⭐ y sube de rango
            </h2>
            <p className="mt-2 text-slate-700">
              Por cada $1 en tu compra, ganas <strong>1 ⭐</strong>. Acumula
              estrellas y alcanza niveles con mejores beneficios. Muestra tu QR
              al pagar para sumar al instante.
            </p>
            <ul className="mt-4 grid sm:grid-cols-3 gap-3">
              {niveles.map((n, i) => (
                <li
                  key={i}
                  className="rounded-2xl p-5 shadow-soft bg-white text-center border border-slate-200"
                >
                  <p
                    className={`font-semibold`}
                    style={{
                      color:
                        n.color === "bronze"
                          ? "#cd7f32"
                          : n.color === "silver"
                          ? "#c0c0c0"
                          : "#d4af37",
                    }}
                  >
                    {n.nombre}
                  </p>
                  <p className="text-sm text-slate-600">{n.req}</p>
                  <p className="text-sm text-slate-700 mt-1">{n.beneficio}</p>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-slate-600">
              Ejemplo: $5 = 5 ⭐. Al llegar a 20 ⭐ pasas a Plata.
            </p>
            <a
              href="#carrito"
              className="inline-flex items-center justify-center px-5 py-3 rounded-2xl font-medium shadow-soft hover:shadow-lg transition bg-brand-700 text-white hover:bg-brand-800 mt-6"
            >
              Registrarse y sumar ⭐
            </a>
          </div>
          <div className="h-64 rounded-3xl shadow-soft overflow-hidden">
            <img
              src="images/nathan-dumlao-pnmRtTHWqDM-unsplash.png" // <- Inicialmente aquí la ia me daba un recuadro verde y lo cambié por una foto ilustrativa
              alt="Barista sirviendo café de especialidad"
              className="w-full h-full object-cover object-center"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>

      {/* CARRITO / APP */}
      <section id="carrito" className="py-16 bg-brand-800">
        <div className="mx-auto max-w-6xl px-4 grid lg:grid-cols-2 gap-8 items-start">
          <div className="text-white">
            <h2 className="text-2xl font-bold">Carrito y descargas</h2>
            <p className="mt-2 text-brand-100">
              Para compras completas (pago/entrega), usa nuestra app: guarda tus
              favoritos, paga en segundos y acumula ⭐ automáticamente.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                className="inline-flex items-center justify-center px-5 py-3 rounded-2xl font-medium shadow-soft hover:shadow-lg transition bg-white text-brand-800 hover:bg-brand-50"
                href="#"
                aria-label="Descargar en App Store (placeholder)"
              >
                App Store
              </a>
              <a
                className="inline-flex items-center justify-center px-5 py-3 rounded-2xl font-medium shadow-soft hover:shadow-lg transition border border-white/40 text-white hover:bg-white/10"
                href="#"
                aria-label="Descargar en Google Play (placeholder)"
              >
                Google Play
              </a>
              <InstallPrompt />
            </div>
            <p className="mt-3 text-brand-100 text-sm">
              También puedes simular una compra.
            </p>
          </div>

          {/* Mini-carrito demostrativo */}
          <div className="rounded-3xl p-6 bg-white shadow-soft">
            <h3 className="font-semibold text-slate-900">
              Tu carrito (simulador)
            </h3>
            <ul className="mt-3 space-y-2 text-slate-700">
              <li>• Americano — $2.00</li>
              <li>• Capuccino — $2.80</li>
            </ul>
            <div className="mt-4 flex items-center justify-between">
              <span className="font-semibold text-slate-900">Total: $4.80</span>
              <button
                className="inline-flex items-center justify-center px-4 py-2 rounded-xl font-medium shadow-soft hover:shadow-lg transition bg-brand-700 text-white hover:bg-brand-800 text-sm"
                aria-label="Ir a pagar en la app"
                onClick={() =>
                  alert("Para pagar de verdad, descarga o abre la app ☕")
                }
              >
                Pagar en la app
              </button>
            </div>
            <p className="mt-2 text-sm text-slate-600">
              *Esta sección es ilustrativa. Si deseas realizar un pedido, hazlo
              desde la app para sumar tus ⭐.
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 bg-white border-t border-slate-200">
        <div className="mx-auto max-w-6xl px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-600">
            © {new Date().getFullYear()} Sweet & Coffee. Tarea 2 de desarrollo
            front por Sergio Rodríguez Franco.
          </p>
          <nav className="text-sm text-slate-600 flex gap-4">
            <a className="hover:text-brand-800" href="#nosotros">
              Nosotros
            </a>
            <a className="hover:text-brand-800" href="#ubicaciones">
              Ubicaciones
            </a>
            <a className="hover:text-brand-800" href="#recompensas">
              Recompensas
            </a>
            <a className="hover:text-brand-800" href="#carrito">
              Carrito/App
            </a>
          </nav>
        </div>
      </footer>
    </>
  );
}
