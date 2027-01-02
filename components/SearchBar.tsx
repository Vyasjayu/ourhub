
"use client";

import { Search, X, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchBar({ value, onChange }: SearchBarProps) {
  const { language } = useLanguage();

  const isHindi = language === "hi";

  return (
    <div className="relative mx-auto w-full max-w-2xl">
      {/* Soft gold background glow */}
      <div className="pointer-events-none absolute -inset-2 rounded-[28px] bg-gradient-to-r from-[#D4A63C]/10 via-[#F4C542]/20 to-[#D4A63C]/10 blur-xl" />

      {/* Search box */}
      <div
        className="
          group relative flex items-center gap-2
          rounded-2xl border border-[#E8D8B2]
          bg-white p-2
          shadow-[0_8px_30px_rgba(23,43,69,0.09)]
          transition-all duration-300
          hover:border-[#D4A63C]/70
          focus-within:border-[#B88722]
          focus-within:shadow-[0_10px_35px_rgba(184,135,34,0.13)]
        "
      >
        {/* Search icon */}
        <div
          className="
            flex h-11 w-11 shrink-0 items-center justify-center
            rounded-xl bg-[#FFF9EC]
            text-[#B88722]
            transition-colors duration-300
            group-focus-within:bg-[#F8F0DC]
          "
        >
          <Search size={20} strokeWidth={2.2} />
        </div>

        {/* Input */}
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={
            isHindi
              ? "कौन सी सर्विस चाहिए? खोजें..."
              : "What service are you looking for?"
          }
          aria-label={isHindi ? "सर्विस खोजें" : "Search services"}
          className="
            h-11 min-w-0 flex-1 bg-transparent
            px-1 text-sm font-medium
            text-[#172B45] outline-none
            placeholder:text-slate-400
            placeholder:font-normal
          "
        />

        {/* Clear button */}
        {value && (
          <button
            type="button"
            onClick={() => onChange("")}
            aria-label={isHindi ? "खोज हटाएं" : "Clear search"}
            className="
              flex h-9 w-9 shrink-0 items-center justify-center
              rounded-full text-slate-400
              transition hover:bg-slate-100 hover:text-[#172B45]
              active:scale-90
            "
          >
            <X size={17} />
          </button>
        )}

        {/* Search button */}
        <button
          type="button"
          aria-label={isHindi ? "खोजें" : "Search"}
          className="
            flex h-11 w-12 shrink-0 items-center justify-center
            rounded-xl
            bg-gradient-to-br from-[#E9C66D] via-[#D4A63C] to-[#B88722]
            text-white shadow-md shadow-[#B88722]/20
            transition-all duration-300
            hover:-translate-y-0.5 hover:shadow-lg
            hover:shadow-[#B88722]/25
            active:scale-95
          "
        >
          <Search size={19} strokeWidth={2.5} />
        </button>
      </div>

      {/* Bottom caption */}
      <div className="mt-2.5 flex items-center justify-between px-2">
        <div className="flex items-center gap-1.5">
          <Sparkles size={12} className="text-[#B88722]" />
          <span className="text-[10px] font-medium tracking-wide text-[#64748B]">
            {isHindi
              ? "भरोसेमंद प्रोफेशनल्स खोजें"
              : "FIND TRUSTED PROFESSIONALS"}
          </span>
        </div>

        <span className="text-[10px] font-bold tracking-wider text-[#B88722]">
          OURHUB
        </span>
      </div>
    </div>
  );
}
