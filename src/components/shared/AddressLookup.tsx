import React, { useState } from "react";
import { MapPin, Search } from "lucide-react";
import { UK_MOCK_ADDRESSES } from "../../data/trades";

export function AddressLookup({
  onPick,
  variant = "light",
  placeholder = "Search UK postcode (e.g. S10 4LP)",
}: {
  onPick: (addr: { address: string; city: string; postcode: string }) => void;
  variant?: "light" | "dark";
  placeholder?: string;
}) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const isDark = variant === "dark";

  const filtered = query.trim()
    ? UK_MOCK_ADDRESSES.filter((a) =>
        a.label.toLowerCase().includes(query.trim().toLowerCase()),
      )
    : UK_MOCK_ADDRESSES;

  return (
    <div className="relative">
      <div className="relative flex items-center">
        <Search
          size={16}
          className={`absolute left-4 pointer-events-none ${
            isDark ? "text-[rgba(28,25,23,0.4)]" : "text-[rgba(28,25,23,0.4)]"
          }`}
        />
        <input
          type="text"
          value={query}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 160)}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          placeholder={placeholder}
          className={`inp ${isDark ? "inp-night" : "inp-paper"} pl-10 pr-3.5`}
        />
      </div>
      {open && (
        <div
          className={`absolute left-0 right-0 top-[calc(100%+6px)] z-40 rounded-[16px] overflow-hidden ${
            isDark
              ? "bg-white border border-[rgba(28,25,23,0.14)] shadow-[0_12px_32px_rgba(0,0,0,0.5)]"
              : "bg-[#fffdf8] border border-[rgba(28,25,23,0.14)] shadow-[0_12px_32px_rgba(28,25,23,0.14)]"
          }`}
        >
          {filtered.length === 0 ? (
            <div className={`px-3.5 py-2.5 text-[12.5px] ${isDark ? "text-[rgba(28,25,23,0.5)]" : "text-[rgba(28,25,23,0.5)]"}`}>
              No postcode match — enter below.
            </div>
          ) : (
            filtered.map((item) => (
              <button
                key={item.label}
                type="button"
                onMouseDown={(e) => {
                  e.preventDefault();
                  onPick({ address: item.address, city: item.city, postcode: item.postcode });
                  setQuery("");
                  setOpen(false);
                }}
                className={`w-full px-4 py-3 text-left text-[14px] font-semibold flex items-center gap-2.5 transition-colors cursor-pointer ${
                  isDark
                    ? "text-[#f6f1e6] hover:bg-[rgba(28,25,23,0.07)]"
                    : "text-[#1c1917] hover:bg-[#f6f1e6]"
                }`}
              >
                <MapPin size={13} className="text-[#ea580c] shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
}
