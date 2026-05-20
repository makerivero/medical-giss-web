"use client";

import type { FormEvent, ReactNode } from "react";
import { useState } from "react";
import { Icon } from "@/components/Icon";
import { contact } from "@/lib/site-data";

const initialState = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

type FormState = typeof initialState;
type FormErrors = Partial<Record<keyof FormState, string>>;

function validate(values: FormState) {
  const errors: FormErrors = {};

  if (!values.name.trim()) errors.name = "Ingresá tu nombre.";
  if (!values.email.trim()) {
    errors.email = "Ingresá tu correo.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Revisá el formato del correo.";
  }
  if (!values.phone.trim()) errors.phone = "Ingresá un teléfono.";
  if (!values.subject.trim()) errors.subject = "Ingresá un asunto.";

  return errors;
}

export function ContactForm() {
  const [values, setValues] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSent(false);
      return;
    }

    const body = encodeURIComponent(
      `Nombre: ${values.name}\nCorreo: ${values.email}\nTelefono: ${values.phone}\n\n${values.message}`,
    );
    const subject = encodeURIComponent(values.subject);
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  function updateField(field: keyof FormState, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: undefined }));
    }
  }

  const inputClass =
    "focus-ring w-full rounded-2xl border-medical-100 bg-white px-4 py-3 text-sm text-slate-800 shadow-sm transition placeholder:text-slate-400 focus:border-medical-400";

  return (
    <form className="grid gap-4" onSubmit={handleSubmit} noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Nombre" error={errors.name}>
          <input
            className={inputClass}
            name="name"
            onChange={(event) => updateField("name", event.target.value)}
            placeholder="Tu nombre"
            value={values.name}
          />
        </Field>
        <Field label="Correo electronico" error={errors.email}>
          <input
            className={inputClass}
            name="email"
            onChange={(event) => updateField("email", event.target.value)}
            placeholder="nombre@email.com"
            type="email"
            value={values.email}
          />
        </Field>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Telefono" error={errors.phone}>
          <input
            className={inputClass}
            name="phone"
            onChange={(event) => updateField("phone", event.target.value)}
            placeholder="+54 9 266..."
            value={values.phone}
          />
        </Field>
        <Field label="Asunto" error={errors.subject}>
          <input
            className={inputClass}
            name="subject"
            onChange={(event) => updateField("subject", event.target.value)}
            placeholder="Consulta por afiliacion"
            value={values.subject}
          />
        </Field>
      </div>
      <Field label="Mensaje" error={errors.message}>
        <textarea
          className={`${inputClass} min-h-32 resize-y`}
          name="message"
          onChange={(event) => updateField("message", event.target.value)}
          placeholder="Contanos que cobertura o plan te interesa."
          value={values.message}
        />
      </Field>
      <button
        className="focus-ring inline-flex w-full items-center justify-center gap-2 rounded-full bg-medical-700 px-6 py-4 text-sm font-bold text-white shadow-soft transition hover:bg-medical-800 sm:w-auto"
        type="submit"
      >
        Enviar consulta
        <Icon name="arrow" className="h-4 w-4" />
      </button>
      {sent ? (
        <p className="rounded-2xl bg-aqua-50 px-4 py-3 text-sm font-semibold text-aqua-800">
          Listo. Se abrira tu cliente de correo para enviar la consulta a Medical Giss.
        </p>
      ) : null}
    </form>
  );
}

function Field({
  children,
  error,
  label,
}: {
  children: ReactNode;
  error?: string;
  label: string;
}) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-slate-700">
      <span>{label}</span>
      {children}
      {error ? <span className="text-xs font-semibold text-red-600">{error}</span> : null}
    </label>
  );
}
