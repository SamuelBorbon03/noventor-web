import { cn } from "@/lib/cn";
import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "link";

interface CommonProps {
  variant?: Variant;
  className?: string;
  children: ReactNode;
}

const base =
  "inline-flex items-center justify-center gap-2 transition-[background-color,color,border-color,transform] duration-200 ease-[cubic-bezier(0.4,0,0.2,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian";

const variants: Record<Variant, string> = {
  // Primario — oro vibrante sobre obsidiana, texto semibold para presencia sólida.
  primary:
    "rounded-[6px] px-7 py-3.5 bg-gold text-obsidian font-semibold tracking-wide hover:bg-gold-deep text-base",
  // Secundario — borde marfil transparente, hover fill sutil.
  secondary:
    "rounded-[6px] px-7 py-3.5 border-[1.5px] border-ivory text-ivory font-medium hover:bg-ivory/10 text-base",
  // Link — texto oro con flecha, peso medio para mantener jerarquía sobre body.
  link:
    "text-gold hover:text-gold-soft font-medium underline-offset-4 decoration-[1.5px] hover:underline text-base after:content-['→'] after:ml-1 after:transition-transform after:duration-200 hover:after:translate-x-0.5",
};

type ButtonAsButton = CommonProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type ButtonAsLink = CommonProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
type ButtonProps = ButtonAsButton | ButtonAsLink;

export function Button(props: ButtonProps) {
  const { variant = "primary", className, children } = props;
  const classes = cn(base, variants[variant], className);

  if ("href" in props && props.href !== undefined) {
    const { href, variant: _v, className: _c, children: _ch, ...rest } = props;
    const isExternal = /^https?:\/\//.test(href);
    if (isExternal) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          {...rest}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </Link>
    );
  }

  const { variant: _v, className: _c, children: _ch, ...rest } = props as ButtonAsButton;
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
