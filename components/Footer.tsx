import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { contact, navItems, whatsappUrl } from "@/lib/site-data";

export function Footer() {
  return (
    <footer className="bg-medical-900 text-white">
      <div className="section-shell grid gap-10 py-12 md:grid-cols-[1.2fr_0.8fr_1fr]">
        <div>
          <Image
            alt="Medical Giss"
            className="h-14 w-auto rounded-xl bg-white px-3 py-2 object-contain"
            height={60}
            src="/medical-giss-logo.png"
            width={142}
          />
          <p className="mt-5 max-w-md text-sm leading-7 text-medical-100">
            Cobertura y servicios medicos con gestor personal, red de prestadores
            y beneficios para afiliados de San Luis.
          </p>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-aqua-200">
            Links rapidos
          </h3>
          <div className="mt-4 grid gap-2">
            {navItems.map((item) => (
              <Link
                className="text-sm text-medical-100 transition hover:text-white"
                href={item.href}
                key={item.href}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-aqua-200">
            Contacto
          </h3>
          <div className="mt-4 grid gap-3 text-sm text-medical-100">
            <a href={`mailto:${contact.email}`} className="transition hover:text-white">
              {contact.email}
            </a>
            <a href={whatsappUrl} className="inline-flex items-center gap-2 transition hover:text-white">
              <Icon name="whatsapp" className="h-4 w-4" />
              {contact.phone}
            </a>
            <p>{contact.address}</p>
            <p>{contact.hours}</p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="section-shell flex flex-col gap-3 py-5 text-xs text-medical-100 sm:flex-row sm:items-center sm:justify-between">
          <p>Medical Giss. Sitio institucional preparado para Vercel.</p>
          <div className="flex gap-4">
            <a href={whatsappUrl} className="transition hover:text-white">
              WhatsApp
            </a>
            <a href={`mailto:${contact.email}`} className="transition hover:text-white">
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
