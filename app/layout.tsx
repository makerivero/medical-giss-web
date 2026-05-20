import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Medical Giss | Cobertura medica en San Luis",
  description:
    "Sitio institucional de Medical Giss. Cobertura medica, planes, red de prestadores, gestor personal y beneficios para afiliados.",
  icons: {
    icon: "/medical-giss-icon.png",
    apple: "/medical-giss-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-AR">
      <body>{children}</body>
    </html>
  );
}
