import React from "react";

/** "paper" = Concept A (Site Sheet, light)  ·  "night" = Concept B (Clean Slate, white) */
export type Tone = "paper" | "night";

const cx = (...parts: (string | false | null | undefined)[]) => parts.filter(Boolean).join(" ");

/* ───────────────────────── Typography ───────────────────────── */

export function Display({
  children,
  tone,
  mobile,
  size = "lg",
  className = "",
}: {
  children: React.ReactNode;
  tone: Tone;
  mobile?: boolean;
  size?: "xl" | "lg" | "md";
  className?: string;
}) {
  const px = mobile
    ? { xl: 28, lg: 24, md: 22 }[size]
    : { xl: 38, lg: 30, md: 25 }[size];
  return (
    <h1
      className={cx(
        "display whitespace-pre-line",
        tone === "paper" ? "text-[#1c1917]" : "text-[#1c1917]",
        className,
      )}
      style={{ fontSize: px }}
    >
      {children}
    </h1>
  );
}

export function Lede({
  children,
  tone,
  className = "",
}: {
  children: React.ReactNode;
  tone: Tone;
  className?: string;
}) {
  return (
    <p
      className={cx(
        "text-[14px] leading-relaxed",
        tone === "paper" ? "text-[rgba(28,25,23,0.64)]" : "text-[rgba(28,25,23,0.62)]",
        className,
      )}
    >
      {children}
    </p>
  );
}

export function Eyebrow({
  children,
  tone,
  dot = true,
  className = "",
}: {
  children: React.ReactNode;
  tone: Tone;
  dot?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cx(
        "inline-flex items-center gap-2 text-[12.5px] font-semibold",
        tone === "paper" ? "text-[#c2410c]" : "text-[#c2410c]",
        className,
      )}
    >
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-[#ea580c]" />}
      {children}
    </div>
  );
}

/* ───────────────────────── Buttons ───────────────────────── */

export function Btn({
  tone,
  variant = "primary",
  size = "lg",
  full,
  icon,
  iconRight,
  hotspot = true,
  className = "",
  children,
  type = "button",
  ...rest
}: {
  tone: Tone;
  variant?: "primary" | "ink" | "ghost";
  size?: "lg" | "md" | "sm";
  full?: boolean;
  icon?: React.ReactNode;
  iconRight?: React.ReactNode;
  hotspot?: boolean;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "type"> & { type?: "button" | "submit" }) {
  return (
    <button
      type={type}
      data-proto-hotspot={hotspot ? "true" : undefined}
      className={cx(
        "btn",
        `btn-${size}`,
        tone === "night" && "btn-pill",
        `btn-${tone}-${variant}`,
        full && "w-full",
        className,
      )}
      {...rest}
    >
      {icon}
      {children}
      {iconRight}
    </button>
  );
}

/** Small text-style link button. */
export function TextLink({
  tone,
  children,
  onClick,
  hotspot = true,
  strong,
  className = "",
}: {
  tone: Tone;
  children: React.ReactNode;
  onClick?: () => void;
  hotspot?: boolean;
  strong?: boolean;
  className?: string;
}) {
  return (
    <button
      type="button"
      data-proto-hotspot={hotspot ? "true" : undefined}
      onClick={onClick}
      className={cx(
        "text-[13px] cursor-pointer transition-colors underline-offset-4 hover:underline",
        strong ? "font-bold" : "font-medium",
        strong
          ? tone === "paper"
            ? "text-[#c2410c]"
            : "text-[#c2410c]"
          : tone === "paper"
            ? "text-[rgba(28,25,23,0.6)] hover:text-[#1c1917]"
            : "text-[rgba(28,25,23,0.6)] hover:text-[#1c1917]",
        className,
      )}
    >
      {children}
    </button>
  );
}

/* ───────────────────────── Form controls ───────────────────────── */

export function Label({
  tone,
  children,
  right,
}: {
  tone: Tone;
  children: React.ReactNode;
  right?: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between mb-1.5">
      <label
        className={cx(
          "text-[12.5px] font-medium",
          tone === "paper" ? "text-[#1c1917]" : "text-[rgba(28,25,23,0.82)]",
        )}
      >
        {children}
      </label>
      {right}
    </div>
  );
}

export function Field({
  tone,
  label,
  labelRight,
  value,
  onChange,
  type = "text",
  placeholder,
  mono,
  prefix,
  suffix,
  inputMode,
  hint,
  maxLength,
  className = "",
  inputClassName = "",
}: {
  tone: Tone;
  label?: string;
  labelRight?: React.ReactNode;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
  mono?: boolean;
  prefix?: string;
  suffix?: React.ReactNode;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  hint?: string;
  maxLength?: number;
  className?: string;
  inputClassName?: string;
}) {
  return (
    <div className={className}>
      {label && (
        <Label tone={tone} right={labelRight}>
          {label}
        </Label>
      )}
      <div className="relative flex items-center">
        {prefix && (
          <span
            className={cx(
              "money absolute left-4 text-[14px] pointer-events-none",
              tone === "paper" ? "text-[rgba(28,25,23,0.5)]" : "text-[rgba(28,25,23,0.5)]",
            )}
          >
            {prefix}
          </span>
        )}
        <input
          type={type}
          value={value}
          maxLength={maxLength}
          inputMode={inputMode}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={cx(
            "inp",
            `inp-${tone}`,
            mono && "money",
            prefix && "pl-12",
            !!suffix && "pr-12",
            inputClassName,
          )}
        />
        {suffix && <div className="absolute right-3.5 flex items-center">{suffix}</div>}
      </div>
      {hint && (
        <div
          className={cx(
            "mt-1.5 text-[11.5px]",
            tone === "paper" ? "text-[rgba(28,25,23,0.5)]" : "text-[rgba(28,25,23,0.45)]",
          )}
        >
          {hint}
        </div>
      )}
    </div>
  );
}

export function Segmented<T extends string>({
  tone,
  options,
  value,
  onChange,
  full = true,
  accent,
  mono,
}: {
  tone: Tone;
  options: { value: T; label: React.ReactNode }[];
  value: T | null;
  onChange: (v: T) => void;
  full?: boolean;
  /** use orange (instead of ink / cream) for the active segment */
  accent?: boolean;
  mono?: boolean;
}) {
  const activeIdx = options.findIndex((o) => o.value === value);
  const wrap =
    tone === "paper"
      ? "relative p-1 rounded-[12px] bg-[#ece5d4]"
      : "relative p-1 rounded-full bg-[rgba(28,25,23,0.06)]";
  const thumbCls = accent
    ? "bg-[#ea580c] shadow-[0_2px_8px_rgba(234,88,12,0.32)]"
    : tone === "paper"
      ? "bg-[#fffdf8] shadow-[0_1px_3px_rgba(28,25,23,0.14)]"
      : "bg-white shadow-[0_1px_3px_rgba(28,25,23,0.16)]";

  return (
    <div
      role="group"
      className={cx(wrap, full ? "grid" : "inline-grid")}
      style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}
    >
      {activeIdx >= 0 && (
        <span
          aria-hidden
          className={cx(
            "pointer-events-none absolute top-1 bottom-1 left-1 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
            tone === "paper" ? "rounded-[9px]" : "rounded-full",
            thumbCls,
          )}
          style={{
            width: `calc((100% - 8px) / ${options.length})`,
            transform: `translateX(${activeIdx * 100}%)`,
          }}
        />
      )}
      {options.map((o) => {
        const active = value === o.value;
        return (
          <button
            key={o.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(o.value)}
            className={cx(
              "relative z-10 h-9 px-3 text-[13px] font-medium transition-colors duration-200 cursor-pointer",
              mono && "money !font-medium",
              tone === "paper" ? "rounded-[9px]" : "rounded-full",
              active
                ? accent
                  ? "text-white"
                  : "text-[#1c1917]"
                : "text-[rgba(28,25,23,0.62)] hover:text-[#1c1917]",
            )}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

export function Tile({
  tone,
  selected,
  onClick,
  icon,
  title,
  sub,
  className = "",
  hotspot = false,
  align = "left",
  children,
}: {
  tone: Tone;
  selected?: boolean;
  onClick?: () => void;
  icon?: React.ReactNode;
  title: React.ReactNode;
  sub?: React.ReactNode;
  className?: string;
  hotspot?: boolean;
  align?: "left" | "center";
  children?: React.ReactNode;
}) {
  const base =
    tone === "paper"
      ? selected
        ? "bg-[#fff6ee] border border-[#ea580c] ring-1 ring-[#ea580c]"
        : "bg-[#fffdf8] border border-[rgba(28,25,23,0.14)] hover:border-[rgba(28,25,23,0.4)]"
      : selected
        ? "bg-[#fff6ee] border border-[#ea580c] ring-1 ring-[#ea580c]"
        : "bg-white border border-[rgba(28,25,23,0.14)] hover:border-[rgba(28,25,23,0.4)]";
  return (
    <button
      type="button"
      aria-pressed={selected}
      data-proto-hotspot={hotspot ? "true" : undefined}
      onClick={onClick}
      className={cx(
        "transition-all duration-200 ease-out active:scale-[0.985] cursor-pointer p-3.5",
        "rounded-[12px]",
        align === "center" ? "text-center flex flex-col items-center" : "text-left",
        base,
        className,
      )}
    >
      {icon && (
        <div
          className={cx(
            "h-8 w-8 rounded-[8px] flex items-center justify-center mb-2.5 transition-colors",
            selected
              ? "bg-[#ea580c] text-white"
              : tone === "paper"
                ? "bg-[#f6f1e6] text-[#1c1917]"
                : "bg-[rgba(28,25,23,0.06)] text-[#1c1917]",
          )}
        >
          {icon}
        </div>
      )}
      <div
        className={cx(
          "text-[14px] font-medium leading-tight",
          tone === "paper" ? "text-[#1c1917]" : "text-[#1c1917]",
        )}
      >
        {title}
      </div>
      {sub && (
        <div
          className={cx(
            "mt-1 text-[12px] leading-snug",
            tone === "paper" ? "text-[rgba(28,25,23,0.55)]" : "text-[rgba(28,25,23,0.55)]",
          )}
        >
          {sub}
        </div>
      )}
      {children}
    </button>
  );
}

/** Round status badge: success tick / danger / orange. */
export function Badge({
  kind = "success",
  size = 64,
  tone,
  children,
}: {
  kind?: "success" | "danger" | "accent";
  size?: number;
  tone: Tone;
  children: React.ReactNode;
}) {
  const palette = {
    success: tone === "paper" ? "bg-[#dcf5e3] text-[#15803d]" : "bg-[#dcf5e3] text-[#15803d]",
    danger: tone === "paper" ? "bg-[#ffe3e3] text-[#cc2222]" : "bg-[#ffe3e3] text-[#cc2222]",
    accent: "bg-[#ea580c] text-white",
  }[kind];
  return (
    <div
      className={cx(
        "pop-in rounded-full flex items-center justify-center shrink-0 [&_svg]:!h-[50%] [&_svg]:!w-[50%]",
        palette,
      )}
      style={{ width: Math.round(size * 0.68), height: Math.round(size * 0.68) }}
    >
      {children}
    </div>
  );
}

/** Small status pill (was a rotated rubber stamp). */
export function Stamp({
  children,
  color = "orange",
  className = "",
}: {
  children: React.ReactNode;
  color?: "orange" | "green" | "ink";
  delay?: number;
  className?: string;
}) {
  const c = {
    orange: "bg-[#fff0e3] text-[#c2410c]",
    green: "bg-[#dcf5e3] text-[#15803d]",
    ink: "bg-[#ece5d4] text-[#1c1917]",
  }[color];
  return (
    <span
      className={cx(
        "inline-flex items-center rounded-full px-2.5 py-1 text-[12px] font-semibold",
        c,
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Staggered entrance wrapper. */
export function Rise({
  children,
  i = 0,
  className = "",
}: {
  children: React.ReactNode;
  i?: number;
  className?: string;
}) {
  return (
    <div className={cx("rise", className)} style={{ ["--d" as string]: `${i * 70}ms` }}>
      {children}
    </div>
  );
}

/** Divider with centered label ("or email"). */
export function OrDivider({ tone, children }: { tone: Tone; children: React.ReactNode }) {
  const line = tone === "paper" ? "bg-[rgba(28,25,23,0.14)]" : "bg-[rgba(28,25,23,0.1)]";
  return (
    <div className="flex items-center gap-3">
      <div className={cx("h-px flex-1", line)} />
      <span
        className={cx(
          "text-[12px]",
          tone === "paper" ? "text-[rgba(28,25,23,0.45)]" : "text-[rgba(28,25,23,0.4)]",
        )}
      >
        {children}
      </span>
      <div className={cx("h-px flex-1", line)} />
    </div>
  );
}

export function BackLink({
  tone,
  onClick,
  className = "",
  children = "Back",
}: {
  tone: Tone;
  onClick: () => void;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <button
      type="button"
      data-proto-hotspot="true"
      onClick={onClick}
      className={cx(
        "inline-flex items-center gap-1.5 text-[13px] font-medium cursor-pointer transition-colors",
        tone === "paper"
          ? "text-[rgba(28,25,23,0.6)] hover:text-[#1c1917]"
          : "text-[rgba(28,25,23,0.6)] hover:text-[#1c1917]",
        className,
      )}
    >
      <span aria-hidden>←</span>
      {children}
    </button>
  );
}

export { cx };
