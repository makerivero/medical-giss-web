"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ButtonLink } from "@/components/ButtonLink";
import { Icon } from "@/components/Icon";
import { navItems, whatsappUrl } from "@/lib/site-data";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-medical-100/80 bg-white/92 backdrop-blur-xl">
      <div className="section-shell flex h-16 items-center justify-between gap-4 sm:h-20">
        <Link
          aria-label="Medical Giss, ir al inicio"
          className="focus-ring rounded-xl"
          href="#inicio"
          onClick={() => setOpen(false)}
        >
          <Image
            alt="Medical Giss"
            className="h-9 w-auto object-contain sm:h-12"
            priority
            src="/medical-giss-logo.png"
            width={142}
            height={60}
          />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegacion principal">
          {navItems.map((item) => (
            <Link
              className="focus-ring rounded-full px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-medical-50 hover:text-medical-800"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <ButtonLink href={whatsappUrl} variant="secondary" icon="whatsapp">
            WhatsApp
          </ButtonLink>
          <ButtonLink href="#afiliarme">Quiero afiliarme</ButtonLink>
        </div>

        <button
          aria-expanded={open}
          aria-label={open ? "Cerrar menu" : "Abrir menu"}
          className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full border border-medical-100 text-medical-800 lg:hidden"
          onClick={() => setOpen((value) => !value)}
          type="button"
        >
          <Icon name={open ? "x" : "menu"} className="h-5 w-5" />
        </button>
      </div>

      {open ? (
        <div className="border-t border-medical-100 bg-white/98 shadow-soft lg:hidden">
          <nav className="section-shell flex flex-col gap-1 py-4" aria-label="Navegacion movil">
            {navItems.map((item) => (
              <Link
                className="rounded-xl px-3 py-3 text-sm font-semibold text-slate-700 transition hover:bg-medical-50"
                href={item.href}
                key={item.href}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <ButtonLink href="#afiliarme" className="w-full" onClick={() => setOpen(false)}>
                Quiero afiliarme
              </ButtonLink>
              <ButtonLink href={whatsappUrl} variant="secondary" icon="whatsapp" className="w-full">
                WhatsApp
              </ButtonLink>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
