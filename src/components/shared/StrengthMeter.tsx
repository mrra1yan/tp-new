import React from "react";

export function strengthOf(password: string) {
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  return Math.min(score, 4);
}

export function StrengthMeter({
  password,
  variant = "light",
}: {
  password: string;
  showRules?: boolean;
  variant?: "light" | "dark";
}) {
  const dark = variant === "dark";
  const s = strengthOf(password);
  const labels = ["", "Weak", "Fair", "Good", "Strong"] as const;
  const barColors = [
    "bg-[rgba(28,25,23,0.08)]",
    "bg-[#ff3b3b]",
    "bg-[#f59e0b]",
    "bg-[#ea580c]",
    "bg-[#30d158]",
  ] as const;

  return (
    <div className="mt-2.5 flex items-center gap-3">
      <div className="flex-1 grid grid-cols-4 gap-1.5">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={`h-1.5 rounded-full transition-all duration-200 ${
              i < s ? barColors[s] : dark ? "bg-[rgba(28,25,23,0.12)]" : "bg-[rgba(28,25,23,0.1)]"
            }`}
          />
        ))}
      </div>
      <span
        className={`text-[12px] w-12 text-right ${
          dark ? "text-[rgba(28,25,23,0.55)]" : "text-[rgba(28,25,23,0.55)]"
        }`}
      >
        {labels[s]}
      </span>
    </div>
  );
}
