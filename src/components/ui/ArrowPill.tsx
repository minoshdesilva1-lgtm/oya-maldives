"use client";

import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "lagoon";
type Size = "md" | "lg";

const base =
  "group/pill inline-flex items-center gap-3 rounded-pill font-body font-medium transition-colors duration-300 select-none";

const sizes: Record<Size, string> = {
  md: "pl-6 pr-2 py-2 text-sm",
  lg: "pl-7 pr-2.5 py-2.5 text-[0.95rem]",
};

const variants: Record<Variant, { wrap: string; circle: string }> = {
  primary: {
    wrap: "bg-clay text-white hover:bg-clay-deep",
    circle: "bg-white text-clay",
  },
  secondary: {
    wrap: "bg-white text-teak ring-1 ring-sand-deep hover:bg-chalk-2",
    circle: "bg-clay text-white",
  },
  lagoon: {
    wrap: "bg-lagoon text-white hover:brightness-95",
    circle: "bg-white text-lagoon",
  },
};

function ArrowCircle({ cls }: { cls: string }) {
  return (
    <span
      className={`grid h-9 w-9 place-items-center rounded-full transition-transform duration-300 group-hover/pill:translate-x-0.5 ${cls}`}
    >
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4 transition-transform duration-300 group-hover/pill:translate-x-px group-hover/pill:-translate-y-px"
        fill="none"
        aria-hidden
      >
        <path
          d="M7 17 L17 7 M9 7 h8 v8"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
};

type AsLink = CommonProps & {
  href: string;
  external?: boolean;
  onClick?: never;
  type?: never;
};
type AsButton = CommonProps & {
  href?: never;
  onClick?: () => void;
  type?: "button" | "submit";
};

export default function ArrowPill(props: AsLink | AsButton) {
  const {
    children,
    variant = "primary",
    size = "md",
    className = "",
  } = props;
  const v = variants[variant];
  const cls = `${base} ${sizes[size]} ${v.wrap} ${className}`;
  const inner = (
    <>
      <span className="whitespace-nowrap">{children}</span>
      <ArrowCircle cls={v.circle} />
    </>
  );

  if ("href" in props && props.href) {
    const isExternal =
      props.external ?? /^(https?:|mailto:|tel:)/.test(props.href);
    if (isExternal) {
      return (
        <a
          href={props.href}
          target="_blank"
          rel="noopener noreferrer"
          className={cls}
        >
          {inner}
        </a>
      );
    }
    return (
      <Link href={props.href} className={cls}>
        {inner}
      </Link>
    );
  }

  return (
    <button
      type={(props as AsButton).type ?? "button"}
      onClick={(props as AsButton).onClick}
      className={cls}
    >
      {inner}
    </button>
  );
}
