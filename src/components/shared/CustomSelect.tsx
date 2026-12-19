import React, { useEffect, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, Search } from "lucide-react";

export interface CustomSelectOption {
  value: string;
  label: string;
  code?: string;
}

export function CustomSelect({
  value,
  options,
  onChange,
  placeholder = "Select…",
  variant = "light",
  searchable = false,
  searchPlaceholder = "Search…",
  direction = "down",
  triggerLabel,
  className = "",
}: {
  value: string;
  options: CustomSelectOption[];
  onChange: (value: string) => void;
  placeholder?: string;
  variant?: "light" | "dark" | "dark-hud";
  searchable?: boolean;
  searchPlaceholder?: string;
  direction?: "down" | "up";
  triggerLabel?: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const rootRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const onOutside = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
        setQuery("");
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setQuery("");
      }
    };
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    if (open && searchable) {
      window.setTimeout(() => searchRef.current?.focus(), 30);
    }
  }, [open, searchable]);

  const selected = options.find((o) => o.value === value);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter(
      (o) => o.label.toLowerCase().includes(q) || o.code?.toLowerCase().includes(q),
    );
  }, [options, query]);

  const hud = variant === "dark-hud";
  const isDark = variant === "dark";

  const triggerCls =
    variant === "light"
      ? `w-full h-[44px] px-3.5 rounded-[10px] bg-[#fffdf8] text-[14.5px] font-normal text-[#1c1917] flex items-center justify-between gap-2 transition-all cursor-pointer ${
          open
            ? "border border-[#ea580c] shadow-[0_0_0_3px_rgba(234,88,12,0.16)]"
            : "border border-[rgba(28,25,23,0.16)] hover:border-[rgba(28,25,23,0.34)]"
        }`
      : variant === "dark"
        ? `w-full h-[44px] px-3.5 rounded-[10px] bg-white text-[14.5px] font-normal text-[#1c1917] flex items-center justify-between gap-2 transition-all cursor-pointer ${
            open
              ? "border border-[#ea580c] shadow-[0_0_0_3px_rgba(234,88,12,0.22)]"
              : "border border-[rgba(28,25,23,0.11)] hover:border-[rgba(28,25,23,0.24)]"
          }`
        : `h-8 px-3 rounded-full bg-[#292524] hover:bg-white/12 border text-[12px] font-bold text-[#fffdf8] inline-flex items-center gap-2 transition-colors cursor-pointer ${
            open ? "border-[#ea580c]" : "border-white/10"
          }`;

  const menuPos =
    direction === "up"
      ? "bottom-[calc(100%+8px)] left-0 min-w-[250px]"
      : "top-[calc(100%+6px)] left-0 right-0";

  const menuCls = hud
    ? "bg-[#1e1b18] border border-[rgba(246,241,230,0.12)] shadow-[0_12px_32px_rgba(0,0,0,0.5)] text-[#f6f1e6]"
    : isDark
    ? "bg-white border border-[rgba(28,25,23,0.12)] shadow-[0_12px_32px_rgba(0,0,0,0.5)] text-[#f6f1e6]"
    : "bg-[#fffdf8] border border-[rgba(28,25,23,0.14)] shadow-[0_12px_32px_rgba(28,25,23,0.14)] text-[#1c1917]";

  return (
    <div ref={rootRef} className={`relative ${variant === "dark-hud" ? "inline-block" : "w-full"} ${className}`}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={triggerCls}
      >
        <span className="truncate flex items-center gap-2">
          {variant === "dark-hud" && selected?.code && (
            <span className="money text-[10.5px] text-[#fdba74]">{selected.code}</span>
          )}
          <span>{triggerLabel ?? selected?.label ?? placeholder}</span>
        </span>
        <ChevronDown
          size={variant === "dark-hud" ? 13 : 15}
          className={`shrink-0 transition-transform duration-150 ${
            open ? "rotate-180" : ""
          } ${hud ? "text-[#f6f1e6]/55" : isDark ? "text-[rgba(28,25,23,0.55)]" : "text-[rgba(28,25,23,0.45)]"}`}
        />
      </button>

      {open && (
        <div role="listbox" className={`absolute ${menuPos} z-50 rounded-[16px] overflow-hidden ${menuCls}`}>
          {searchable && (
            <div className={`p-2 border-b ${isDark ? "border-[rgba(28,25,23,0.1)]" : "border-[rgba(28,25,23,0.08)]"}`}>
              <div className="relative flex items-center">
                <Search
                  size={13}
                  className={`absolute left-2.5 pointer-events-none ${
                    isDark ? "text-[rgba(28,25,23,0.45)]" : "text-[rgba(28,25,23,0.4)]"
                  }`}
                />
                <input
                  ref={searchRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={searchPlaceholder}
                  className={`w-full h-8 pl-8 pr-2.5 rounded-[8px] text-[12.5px] focus:outline-none ${
                    isDark
                      ? "bg-[rgba(28,25,23,0.04)] text-[#1c1917] placeholder:text-[rgba(28,25,23,0.35)]"
                      : "bg-[#f6f1e6] text-[#1c1917] placeholder:text-[rgba(28,25,23,0.4)]"
                  }`}
                />
              </div>
            </div>
          )}

          <div className={`max-h-[220px] overflow-y-auto p-1.5 ${hud ? "thin-scroll-dark" : "thin-scroll"}`}>
            {filtered.length === 0 ? (
              <div className={`px-3 py-2 text-[12.5px] ${isDark ? "text-[rgba(28,25,23,0.45)]" : "text-[rgba(28,25,23,0.45)]"}`}>
                No match
              </div>
            ) : (
              filtered.map((opt) => {
                const isSelected = opt.value === value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      onChange(opt.value);
                      setOpen(false);
                      setQuery("");
                    }}
                    className={`w-full px-3 py-2.5 rounded-[10px] text-left text-[14px] flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                      hud
                        ? isSelected
                          ? "bg-[rgba(234,88,12,0.2)] text-[#fffdf8] font-semibold"
                          : "text-[#f6f1e6]/80 hover:bg-white/7 hover:text-white"
                        : isDark
                        ? isSelected
                          ? "bg-[rgba(234,88,12,0.12)] text-[#1c1917] font-semibold"
                          : "text-[rgba(28,25,23,0.8)] hover:bg-[rgba(28,25,23,0.07)] hover:text-[#1c1917]"
                        : isSelected
                          ? "bg-[#f6f1e6] text-[#1c1917] font-semibold"
                          : "text-[#1c1917]/80 hover:bg-[#f6f1e6]/70"
                    }`}
                  >
                    <span className="truncate flex items-center gap-2">
                      {opt.code && (
                        <span
                          className={`money text-[10px] px-1.5 py-0.5 rounded ${
                            isSelected ? "bg-[#ea580c] text-white" : "bg-[rgba(128,128,128,0.18)] opacity-80"
                          }`}
                        >
                          {opt.code}
                        </span>
                      )}
                      <span className="truncate">{opt.label}</span>
                    </span>
                    {isSelected && <Check size={14} className="text-[#ea580c] shrink-0" strokeWidth={2.8} />}
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
