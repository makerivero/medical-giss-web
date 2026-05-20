export const whatsappNumber = "5492665008961";
export const whatsappMessage = encodeURIComponent(
  "Hola Medical Giss, quiero recibir informacion para afiliarme.",
);
export const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

export const navItems = [
  { label: "Inicio", href: "#inicio" },
  { label: "Beneficios", href: "#beneficios" },
  { label: "Servicios", href: "#servicios" },
  { label: "Planes", href: "#planes" },
  { label: "Prestadores", href: "#prestadores" },
  { label: "Medical Club", href: "#medical-club" },
  { label: "Contacto", href: "#contacto" },
];

export const benefits = [
  {
    title: "Tus aportes tienen mas valor",
    text: "Solo con el 3% de descuento por ley de tu recibo de sueldo.",
    icon: "wallet",
  },
  {
    title: "Menor costo en bonos y ordenes",
    text: "Accede a consultas y practicas con mejores condiciones en prestadores adheridos.",
    icon: "receipt",
  },
  {
    title: "Acuerdos especiales",
    text: "Convenios con centros medicos regionales y nacionales para facilitar tu atencion.",
    icon: "handshake",
  },
  {
    title: "Reintegros en tiempo",
    text: "Acompanamiento para gestionar reintegros con valores claros y prestadores adheridos.",
    icon: "refresh",
  },
  {
    title: "Gestor personal y familiar",
    text: "Una persona asignada te ayuda a resolver autorizaciones, ordenes y consultas.",
    icon: "user",
  },
];

export const services = [
  {
    title: "Red Nacional de Alta Complejidad",
    text: "Convenios para cirugia cardiovascular, hemodinamia, neurocirugia, trasplantes y tratamientos complejos.",
    detail: "Referencias en Cordoba, Buenos Aires y Mendoza.",
    icon: "network",
  },
  {
    title: "Red de Prestadores San Luis",
    text: "Principales clinicas, sanatorios, policonsultorios y profesionales de San Luis.",
    detail:
      "Hospital Ramon Carrillo, Sanatorio Rivadavia, CERHU, Clinica Italia y Sanatorio Ramos Mejia.",
    icon: "building",
  },
  {
    title: "Red Ser Salud Mendoza",
    text: "Acceso a prestadores en Mendoza consultando previamente con tu gestor personal.",
    detail: "Incluye centros de referencia segun disponibilidad y plan vigente.",
    icon: "map",
  },
  {
    title: "Medical Club",
    text: "Una red de beneficios pensada para afiliados, con propuestas para vos y tu familia.",
    detail: "Beneficios en preparacion y comunicacion directa para afiliados.",
    icon: "spark",
  },
];

export const plans = [
  {
    name: "Medical Giss",
    intro: "Cobertura esencial con gestor personal y acceso a la red de prestadores.",
    benefits: [
      "Gestor de prestaciones personal y familiar",
      "Acceso a Hospital Carrillo y principales sanatorios",
      "Ordenes de consulta bonificadas",
      "5 formas de acceder a tus ordenes",
    ],
  },
  {
    name: "Medical Plus",
    intro: "Mas beneficios y mejores bonificaciones para el uso frecuente de prestaciones.",
    badge: "Mas elegido",
    featured: true,
    benefits: [
      "Mayor bonificacion en ordenes de consulta",
      "Odontologia y psicologia con ordenes bonificadas",
      "Sanatorio Rivadavia, CERHU, Clinica Italia y Ramos Mejia",
      "Mayor monto de reintegros",
    ],
  },
  {
    name: "Medical Plus+",
    intro: "Una opcion superior para familias que buscan mayor respaldo y acompanamiento.",
    benefits: [
      "Gestion familiar prioritaria",
      "Reintegros a valores de prestadores adheridos",
      "Alta complejidad con convenios nacionales",
      "Asesoramiento para prestaciones especiales",
    ],
  },
];

export const providers = [
  "Hospital Ramon Carrillo",
  "Sanatorio Rivadavia",
  "CERHU",
  "Clinica Italia",
  "Sanatorio Ramos Mejia",
  "Policonsultorios y profesionales",
];

export const contact = {
  email: "contacto@medicalgiss.com.ar",
  phone: "+54 9 2665-008961",
  address: "Pringles 539, San Luis Capital",
  hours: "Lunes a viernes de 8 a 15 hs",
};
