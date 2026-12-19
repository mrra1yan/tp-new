import React, { useRef } from "react";

export function OtpDigits({
  value,
  onChange,
  interactive = true,
  variant = "light",
}: {
  value: string[];
  onChange: (digits: string[]) => void;
  interactive?: boolean;
  variant?: "light" | "dark";
}) {
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const isDark = variant === "dark";

  const handleChange = (index: number, raw: string) => {
    const clean = raw.replace(/\D/g, "");
    if (!clean) {
      const next = [...value];
      next[index] = "";
      onChange(next);
      return;
    }
    const next = [...value];
    clean
      .slice(0, 6 - index)
      .split("")
      .forEach((d, offset) => {
        next[index + offset] = d;
      });
    onChange(next);
    refs.current[Math.min(index + clean.length, 5)]?.focus();
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !value[index] && index > 0) {
      refs.current[index - 1]?.focus();
    }
    if (e.key === "ArrowLeft" && index > 0) refs.current[index - 1]?.focus();
    if (e.key === "ArrowRight" && index < 5) refs.current[index + 1]?.focus();
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (pasted) {
      e.preventDefault();
      const next = Array.from({ length: 6 }, (_, i) => pasted[i] ?? "");
      onChange(next);
      refs.current[Math.min(pasted.length, 5)]?.focus();
    }
  };

  const tileCls = isDark
    ? "h-[48px] flex-1 min-w-0 rounded-[10px] bg-[rgba(28,25,23,0.03)] border border-[rgba(28,25,23,0.13)] text-[#1c1917] focus:border-[#ea580c] focus:shadow-[0_0_0_3px_rgba(234,88,12,0.22)]"
    : "h-[48px] flex-1 min-w-0 rounded-[10px] bg-[#fffdf8] border border-[rgba(28,25,23,0.18)] text-[#1c1917] focus:border-[#ea580c] focus:shadow-[0_0_0_3px_rgba(234,88,12,0.16)]";

  return (
    <div className="space-y-2.5">
      <div className="flex items-center gap-2">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <React.Fragment key={i}>
            {i === 3 && (
              <span
                className={`px-0.5 select-none ${
                  isDark ? "text-[rgba(28,25,23,0.25)]" : "text-[rgba(28,25,23,0.22)]"
                }`}
              >
                –
              </span>
            )}
            <input
              ref={(el) => {
                refs.current[i] = el;
              }}
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={value[i] ?? ""}
              onChange={(e) => handleChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              onPaste={handlePaste}
              aria-label={`Digit ${i + 1} of 6`}
              placeholder="·"
              className={`${tileCls} money text-[26px] font-medium text-center transition-all focus:outline-none`}
            />
          </React.Fragment>
        ))}
      </div>
      {interactive && value.join("").length < 6 && (
        <button
          type="button"
          onClick={() => onChange(["4", "8", "2", "9", "1", "0"])}
          className={`text-[12.5px] font-bold cursor-pointer ${isDark ? "text-[#c2410c] hover:text-[#ea580c]" : "text-[#c2410c] hover:text-[#ea580c]"}`}
        >
          Fill demo code · 482–910
        </button>
      )}
    </div>
  );
}
