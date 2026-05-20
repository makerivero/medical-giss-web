import Image from "next/image";
import { ButtonLink } from "@/components/ButtonLink";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Icon } from "@/components/Icon";
import { SectionHeading } from "@/components/SectionHeading";
import {
  benefits,
  contact,
  plans,
  providers,
  services,
  whatsappUrl,
} from "@/lib/site-data";

const cartillaUrl =
  "https://www.medicalgiss.com.ar/wp-content/uploads/2025/02/MedicalGiss-Cartilla-de-Prestadores-05-02-2025.pdf";
const heroImageUrl =
  "https://images.pexels.com/photos/19957216/pexels-photo-19957216.jpeg?auto=compress&cs=tinysrgb&w=1800";

export default function Home() {
  return (
    <>
      <Header />
      <main className="overflow-hidden">
        <Hero />
        <QuickAccess />
        <Benefits />
        <PersonalManager />
        <Services />
        <Plans />
        <Providers />
        <MedicalClub />
        <Join />
        <Contact />
      </main>
      <FloatingWhatsApp />
      <Footer />
    </>
  );
}

function Hero() {
  return (
    <section
      id="inicio"
      className="mesh-bg relative pt-20 sm:pt-28"
    >
      <div className="section-shell grid items-center gap-9 pb-14 lg:min-h-[720px] lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 lg:pb-20">
        <div className="max-w-2xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-aqua-200 bg-white/85 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-aqua-800 shadow-sm backdrop-blur sm:text-sm">
            <Icon name="heart" className="h-4 w-4" />
            Salud cercana en San Luis
          </div>
          <h1 className="text-4xl font-bold leading-[1.04] tracking-normal text-medical-900 sm:text-6xl lg:text-7xl">
            Tus aportes tienen mas valor
          </h1>
          <p className="mt-5 text-base leading-7 text-slate-600 sm:text-xl sm:leading-8">
            Cobertura medica con amplia red de prestadores, gestor personal y
            beneficios para vos y tu familia.
          </p>
          <div className="mt-7 grid gap-3 sm:flex sm:flex-row">
            <ButtonLink href="#afiliarme" icon="arrow" className="min-h-14 text-base">
              Quiero afiliarme
            </ButtonLink>
            <ButtonLink href="#prestadores" variant="secondary" className="min-h-14 text-base">
              Ver prestadores
            </ButtonLink>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {[
              ["3%", "descuento por ley"],
              ["Gestor", "personal y familiar"],
              ["Red", "regional y nacional"],
            ].map(([value, label]) => (
              <div
                className="rounded-3xl border border-white bg-white/75 p-4 shadow-card backdrop-blur"
                key={label}
              >
                <p className="text-2xl font-bold text-medical-800">{value}</p>
                <p className="mt-1 text-sm font-medium text-slate-600">{label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute -right-8 -top-8 hidden h-40 w-40 rounded-full bg-aqua-200/50 blur-3xl sm:block" />
          <div className="relative rounded-[2rem] border border-white bg-white p-3 shadow-soft">
            <div className="relative h-[260px] overflow-hidden rounded-[1.45rem] sm:h-[420px] lg:h-[520px]">
              <Image
                alt="Profesional de salud acompanando una consulta familiar"
                className="object-cover object-[58%_center]"
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                src={heroImageUrl}
              />
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-center">
              <div className="rounded-3xl bg-medical-50 p-4">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-aqua-700">
                  Gestor personal
                </p>
                <p className="mt-1 text-sm font-bold leading-6 text-medical-900 sm:text-base">
                  Acompanamiento para autorizar, consultar y resolver mas simple.
                </p>
              </div>
              <a
                className="focus-ring inline-flex h-12 items-center justify-center gap-2 rounded-full bg-aqua-500 px-5 text-sm font-bold text-white shadow-card transition hover:bg-aqua-600"
                href={whatsappUrl}
                rel="noreferrer"
                target="_blank"
              >
                <Icon name="whatsapp" className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function QuickAccess() {
  const actions = [
    {
      title: "Hablar con un asesor",
      text: "Recibi orientacion para afiliarte.",
      href: whatsappUrl,
      icon: "whatsapp",
    },
    {
      title: "Comparar planes",
      text: "Medical Giss, Plus y Plus+.",
      href: "#planes",
      icon: "receipt",
    },
    {
      title: "Ver prestadores",
      text: "Cartilla regional y nacional.",
      href: "#prestadores",
      icon: "building",
    },
  ];

  return (
    <section className="relative z-20 bg-[#f8fcff] pb-12">
      <div className="section-shell">
        <div className="grid gap-3 rounded-[2rem] border border-medical-100 bg-white p-3 shadow-soft sm:grid-cols-3 sm:p-4">
          {actions.map((action) => (
            <a
              className="focus-ring group flex items-center gap-4 rounded-[1.4rem] bg-medical-50/70 p-4 transition hover:bg-aqua-50"
              href={action.href}
              key={action.title}
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-medical-700 shadow-card transition group-hover:bg-aqua-100 group-hover:text-aqua-800">
                <Icon name={action.icon as never} className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-sm font-bold text-medical-900">{action.title}</span>
                <span className="mt-1 block text-xs leading-5 text-slate-600">{action.text}</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Benefits() {
  return (
    <section id="beneficios" className="bg-white py-14 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Por que Medical Giss"
          title="Beneficios pensados para que tu cobertura rinda mas"
          text="Una propuesta cercana, con convenios, reintegros y apoyo personalizado para simplificar el acceso a la atencion."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {benefits.map((benefit) => (
            <article
              className="card-border rounded-3xl bg-white p-5 shadow-card transition hover:-translate-y-1 hover:shadow-soft sm:p-6"
              key={benefit.title}
            >
              <div className="flex items-start gap-4 lg:block">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-medical-50 text-medical-700">
                  <Icon name={benefit.icon as never} className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-medical-900 lg:mt-5 lg:text-lg">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600 lg:mt-3">{benefit.text}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function PersonalManager() {
  const bullets = [
    "Gestion de ordenes",
    "Asesoramiento personalizado",
    "Acompanamiento familiar",
    "Tramites mas simples",
  ];

  return (
    <section className="bg-medical-50 py-14 sm:py-24">
      <div className="section-shell grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="relative overflow-hidden rounded-[2rem] bg-medical-900 p-7 text-white shadow-soft sm:p-10">
          <div className="absolute right-0 top-0 h-full w-28 bg-aqua-300/10" />
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-aqua-200">
            Gestor personal y familiar
          </p>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Evita tramites y demoras</h2>
          <p className="mt-5 text-base leading-7 text-medical-100">
            Un gestor personal designado para vos y tu familia se encarga de
            ayudarte a gestionar el acceso a tus prestaciones.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {bullets.map((item) => (
              <div className="flex items-center gap-3 rounded-2xl bg-white/10 p-3" key={item}>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-aqua-300 text-medical-900">
                  <Icon name="check" className="h-4 w-4" />
                </span>
                <span className="text-sm font-semibold">{item}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            ["Ordenes", "Gestiona autorizaciones y consultas con menos vueltas."],
            ["Familia", "Un mismo acompanamiento para tu grupo familiar."],
            ["Prestadores", "Orientacion para elegir donde atenderte segun tu necesidad."],
            ["Seguimiento", "Ayuda para reintegros y prestaciones especiales."],
          ].map(([title, text]) => (
            <div className="card-border rounded-3xl bg-white p-5 shadow-card sm:p-6" key={title}>
              <p className="text-2xl font-bold text-medical-700 sm:text-3xl">{title}</p>
              <p className="mt-3 leading-7 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="servicios" className="bg-white py-14 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Nuestros servicios"
          title="Red medica, alta complejidad y beneficios en un solo lugar"
          text="Medical Giss combina prestadores locales, convenios nacionales y acompanamiento personalizado."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {services.map((service) => (
            <article
              className="card-border rounded-3xl bg-gradient-to-br from-white to-medical-50/70 p-5 shadow-card sm:p-7"
              key={service.title}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-aqua-100 text-aqua-800">
                <Icon name={service.icon as never} className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-xl font-bold text-medical-900">{service.title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{service.text}</p>
              <p className="mt-4 rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-medical-800">
                {service.detail}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Plans() {
  return (
    <section id="planes" className="bg-medical-50 py-14 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Nuestros planes"
          title="Elegi la cobertura que mejor acompaña a tu familia"
          text="Planes claros, con gestor de prestaciones, bonificaciones, reintegros y acceso a prestadores de referencia."
        />
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {plans.map((plan) => (
            <article
              className={`relative rounded-[2rem] p-6 shadow-card sm:p-7 ${
                plan.featured
                  ? "bg-gradient-to-br from-medical-900 to-medical-700 text-white ring-4 ring-aqua-200"
                  : "card-border bg-white text-medical-900"
              }`}
              key={plan.name}
            >
              {plan.badge ? (
                <span className="absolute right-6 top-6 rounded-full bg-aqua-300 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-medical-900">
                  {plan.badge}
                </span>
              ) : null}
              <h3 className="text-2xl font-bold">{plan.name}</h3>
              <p className={`mt-4 leading-7 ${plan.featured ? "text-medical-100" : "text-slate-600"}`}>
                {plan.intro}
              </p>
              <ul className="mt-7 grid gap-4">
                {plan.benefits.map((benefit) => (
                  <li className="flex gap-3 text-sm font-semibold" key={benefit}>
                    <span
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                        plan.featured ? "bg-aqua-300 text-medical-900" : "bg-aqua-100 text-aqua-800"
                      }`}
                    >
                      <Icon name="check" className="h-3.5 w-3.5" />
                    </span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
              <ButtonLink
                href={whatsappUrl}
                variant={plan.featured ? "secondary" : "primary"}
                className="mt-8 w-full"
                icon="whatsapp"
              >
                Consultar plan
              </ButtonLink>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Providers() {
  return (
    <section id="prestadores" className="bg-white py-20 sm:py-24">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <SectionHeading
          align="left"
          eyebrow="Prestadores"
          title="Amplia red regional y nacional"
          text="Contamos con una amplia red de prestadores regionales y nacionales. La cartilla se actualiza de forma continua, por eso recomendamos consultar vigencia con tu gestor."
        />
        <div className="grid gap-4 sm:grid-cols-2">
          {providers.map((provider) => (
            <div className="card-border flex items-center gap-3 rounded-2xl bg-white p-4 shadow-card" key={provider}>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-medical-50 text-medical-700">
                <Icon name="building" className="h-5 w-5" />
              </span>
              <span className="text-sm font-bold text-medical-900">{provider}</span>
            </div>
          ))}
          <ButtonLink href={cartillaUrl} variant="primary" className="sm:col-span-2" icon="arrow">
            Ver cartilla de prestadores
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

function MedicalClub() {
  return (
    <section id="medical-club" className="bg-aqua-50 py-20 sm:py-24">
      <div className="section-shell grid items-center gap-8 lg:grid-cols-[1fr_0.9fr]">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-aqua-800">
            Medical Club
          </p>
          <h2 className="mt-4 text-3xl font-bold text-medical-900 sm:text-4xl">
            Beneficios para disfrutar tambien fuera del consultorio
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
            Una red de beneficios pensada para afiliados, con propuestas que
            Medical Giss prepara para acompanar el bienestar cotidiano.
          </p>
        </div>
        <div className="rounded-[2rem] bg-white p-7 shadow-soft">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-aqua-100 text-aqua-800">
            <Icon name="spark" className="h-6 w-6" />
          </div>
          <p className="mt-6 text-2xl font-bold text-medical-900">Beneficios para afiliados</p>
          <p className="mt-3 leading-7 text-slate-600">
            Promociones, acuerdos y ventajas exclusivas comunicadas por canales oficiales.
          </p>
        </div>
      </div>
    </section>
  );
}

function Join() {
  return (
    <section id="afiliarme" className="bg-white py-20 sm:py-24">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <SectionHeading
            align="left"
            eyebrow="Afiliarme"
            title="Dejanos tus datos y un asesor se comunicara con vos"
            text="Podemos orientarte sobre planes, prestadores, beneficios y requisitos para iniciar la afiliacion."
          />
          <div className="mt-8 rounded-3xl bg-medical-50 p-6">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-medical-700">
              Tambien podes escribirnos
            </p>
            <ButtonLink href={whatsappUrl} variant="secondary" icon="whatsapp" className="mt-4">
              Consultar por WhatsApp
            </ButtonLink>
          </div>
        </div>
        <div className="card-border rounded-[2rem] bg-white p-6 shadow-soft sm:p-8">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contacto" className="bg-medical-50 py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Contacto"
          title="Estamos en San Luis Capital"
          text="Atencion personalizada en delegacion y canales digitales para consultas de afiliacion y prestaciones."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="grid gap-4">
            {[
              ["Email", contact.email, `mailto:${contact.email}`],
              ["Telefono / WhatsApp", contact.phone, whatsappUrl],
              ["Direccion", contact.address, ""],
              ["Horario", contact.hours, ""],
            ].map(([label, value, href]) => (
              <div className="card-border rounded-3xl bg-white p-6 shadow-card" key={label}>
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-aqua-700">
                  {label}
                </p>
                {href ? (
                  <a className="mt-2 block text-lg font-bold text-medical-900 hover:text-medical-700" href={href}>
                    {value}
                  </a>
                ) : (
                  <p className="mt-2 text-lg font-bold text-medical-900">{value}</p>
                )}
              </div>
            ))}
          </div>
          <div className="overflow-hidden rounded-[2rem] bg-white p-3 shadow-soft">
            <iframe
              aria-label="Mapa de Medical Giss en Pringles 539, San Luis Capital"
              className="h-[420px] w-full rounded-[1.5rem] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps?q=Pringles%20539%2C%20San%20Luis%2C%20Argentina&output=embed"
              title="Ubicacion Medical Giss"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function FloatingWhatsApp() {
  return (
    <a
      aria-label="Escribir a Medical Giss por WhatsApp"
      className="focus-ring fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-aqua-500 text-white shadow-soft transition hover:bg-aqua-600"
      href={whatsappUrl}
      rel="noreferrer"
      target="_blank"
    >
      <Icon name="whatsapp" className="h-7 w-7" />
    </a>
  );
}
