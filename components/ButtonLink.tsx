import Link from "next/link";
import type { MouseEventHandler, ReactNode } from "react";
import { Icon } from "@/components/Icon";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  icon?: "arrow" | "whatsapp";
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};

const variants = {
  primary:
    "bg-medical-700 text-white shadow-soft hover:bg-medical-800",
  secondary:
    "border border-medical-200 bg-white text-medical-800 hover:border-medical-300 hover:bg-medical-50",
  ghost:
    "text-medical-800 hover:bg-medical-50",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  icon,
  className = "",
  onClick,
}: ButtonLinkProps) {
  const isExternal = href.startsWith("http");
  const classes = `focus-ring inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition ${variants[variant]} ${className}`;

  if (isExternal) {
    return (
      <a className={classes} href={href} onClick={onClick} rel="noreferrer" target="_blank">
        {children}
        {icon ? <Icon name={icon} className="h-4 w-4" /> : null}
      </a>
    );
  }

  return (
    <Link className={classes} href={href} onClick={onClick}>
      {children}
      {icon ? <Icon name={icon} className="h-4 w-4" /> : null}
    </Link>
  );
}
