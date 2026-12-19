import React from "react";

export function TradePactMark({ size = 28, className = "" }: { size?: number; className?: string }) {
  return (
    <img
      src="/tradepact-mark.svg"
      alt="TradePact"
      width={size}
      height={size}
      className={className}
      draggable={false}
    />
  );
}

export function TradePactWordmark({
  light = false,
  height = 24,
  className = "",
}: {
  light?: boolean;
  height?: number;
  className?: string;
}) {
  return (
    <img
      src="/logo.png"
      alt="TradePact"
      style={{ height }}
      className={`w-auto select-none ${light ? "brightness-0 invert" : ""} ${className}`}
      draggable={false}
    />
  );
}

export function TradePactCompact({
  height = 72,
  className = "",
}: {
  height?: number;
  className?: string;
}) {
  return (
    <img
      src="/compact logo.png"
      alt="TradePact"
      style={{ height }}
      className={`w-auto object-contain select-none ${className}`}
      draggable={false}
    />
  );
}
