import React from "react";

export function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09Z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.99.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18a11 11 0 0 0 0 9.86l2.85-2.22.81-.62Z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38Z"
      />
    </svg>
  );
}

export function AppleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
    </svg>
  );
}

export function OAuthButtons({
  onGoogle,
  onApple,
  variant = "light",
  buttonClassName = "",
}: {
  onGoogle: () => void;
  onApple: () => void;
  variant?: "light" | "dark";
  buttonClassName?: string;
}) {
  const btnCls =
    variant === "light"
      ? "h-[42px] rounded-[12px] bg-[#fffdf8] border border-[rgba(28,25,23,0.18)] hover:border-[rgba(28,25,23,0.5)] text-[13.5px] font-medium text-[#1c1917] active:translate-y-px transition-all flex items-center justify-center gap-2.5 cursor-pointer"
      : "h-[42px] rounded-full bg-[rgba(28,25,23,0.06)] hover:bg-[rgba(28,25,23,0.11)] border border-[rgba(28,25,23,0.13)] text-[13.5px] font-medium text-[#1c1917] active:scale-[0.98] transition-all flex items-center justify-center gap-2.5 cursor-pointer";

  return (
    <div className="grid grid-cols-2 gap-2.5">
      <button type="button" data-proto-hotspot="true" onClick={onGoogle} className={`${btnCls} ${buttonClassName}`}>
        <GoogleIcon />
        <span>Google</span>
      </button>
      <button type="button" data-proto-hotspot="true" onClick={onApple} className={`${btnCls} ${buttonClassName}`}>
        <AppleIcon />
        <span>Apple</span>
      </button>
    </div>
  );
}

export function LegalConsent({
  variant = "light",
  align = "center",
}: {
  variant?: "light" | "dark";
  align?: "left" | "center";
}) {
  return (
    <p
      className={`${align === "left" ? "text-left" : "text-center"} text-[12px] ${
        variant === "dark" ? "text-[rgba(28,25,23,0.45)]" : "text-[rgba(28,25,23,0.5)]"
      }`}
    >
      <span className="hover:underline cursor-pointer">Terms</span>
      {" · "}
      <span className="hover:underline cursor-pointer">Privacy</span>
      {" · "}
      <span>Not an accountancy service</span>
    </p>
  );
}
