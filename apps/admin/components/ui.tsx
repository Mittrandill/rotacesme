import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export function cx(...parts: (string | false | null | undefined)[]) {
  return parts.filter(Boolean).join(" ");
}

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cx(
        "rounded-[var(--radius-card)] border border-glass-border bg-glass p-5",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function PageHeader({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-display text-2xl font-semibold text-foam">{title}</h1>
        {description ? <p className="mt-1 text-sm text-sage">{description}</p> : null}
      </div>
      {action}
    </div>
  );
}

const buttonBase =
  "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[var(--radius-pill)] px-5 text-sm font-semibold transition-opacity disabled:opacity-60";

const buttonVariants = {
  primary: "bg-mint text-on-mint hover:opacity-90",
  secondary: "border border-glass-border bg-glass-strong text-foam hover:opacity-90",
  danger: "border border-coral/40 bg-coral/10 text-coral hover:opacity-90",
  ghost: "text-sage hover:text-foam",
} as const;

type ButtonVariant = keyof typeof buttonVariants;

export function Button({
  variant = "primary",
  className,
  ...props
}: ComponentProps<"button"> & { variant?: ButtonVariant }) {
  return <button className={cx(buttonBase, buttonVariants[variant], className)} {...props} />;
}

export function LinkButton({
  variant = "primary",
  className,
  ...props
}: ComponentProps<typeof Link> & { variant?: ButtonVariant }) {
  return <Link className={cx(buttonBase, buttonVariants[variant], className)} {...props} />;
}

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-foam">{label}</span>
      {children}
      {hint ? <span className="mt-1 block text-xs text-sage">{hint}</span> : null}
    </label>
  );
}

const controlClass =
  "w-full rounded-xl border border-glass-border bg-panel px-4 py-2.5 text-sm text-foam placeholder:text-sage focus:border-mint";

export function Input(props: ComponentProps<"input">) {
  return <input {...props} className={cx(controlClass, props.className)} />;
}

export function Textarea(props: ComponentProps<"textarea">) {
  return <textarea {...props} className={cx(controlClass, "min-h-24", props.className)} />;
}

export function Select(props: ComponentProps<"select">) {
  return <select {...props} className={cx(controlClass, props.className)} />;
}

export function Badge({
  children,
  tone = "sage",
}: {
  children: ReactNode;
  tone?: "mint" | "amber" | "sage" | "coral" | "iris";
}) {
  const tones = {
    mint: "bg-mint-dim text-mint",
    amber: "bg-amber/15 text-amber",
    sage: "bg-glass-strong text-sage",
    coral: "bg-coral/15 text-coral",
    iris: "bg-iris/15 text-iris",
  } as const;
  return (
    <span
      className={cx(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium",
        tones[tone],
      )}
    >
      {children}
    </span>
  );
}

export function Table({ head, children }: { head: ReactNode; children: ReactNode }) {
  return (
    <div className="overflow-x-auto rounded-[var(--radius-card)] border border-glass-border">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead className="bg-glass text-xs uppercase tracking-wide text-sage">{head}</thead>
        <tbody className="divide-y divide-glass-border">{children}</tbody>
      </table>
    </div>
  );
}

export function Th({ children, className }: { children: ReactNode; className?: string }) {
  return <th className={cx("px-4 py-3 font-medium", className)}>{children}</th>;
}

export function Td({ children, className }: { children: ReactNode; className?: string }) {
  return <td className={cx("px-4 py-3 align-middle text-foam", className)}>{children}</td>;
}

export function EmptyRow({ colSpan, text }: { colSpan: number; text: string }) {
  return (
    <tr>
      <td colSpan={colSpan} className="px-4 py-10 text-center text-sm text-sage">
        {text}
      </td>
    </tr>
  );
}
