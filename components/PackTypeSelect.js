"use client";

import { ChevronDown } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const packTypes = [
  { label: "Texture packs", value: "texture-packs" },
  { label: "Mods", value: "mods" },
  { label: "Maps", value: "maps" },
  { label: "Skins", value: "skins" },
];

export default function PackTypeSelect({ selectedType }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const selectRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const selectedPackType =
    packTypes.find((packType) => packType.value === selectedType) || packTypes[0];

  useEffect(() => {
    function closeOnOutsideClick(event) {
      if (!selectRef.current || selectRef.current.contains(event.target)) {
        return;
      }

      setIsOpen(false);
    }

    document.addEventListener("pointerdown", closeOnOutsideClick);

    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
    };
  }, []);

  function selectPackType(value) {
    const nextParams = new URLSearchParams(searchParams.toString());
    nextParams.set("type", value);
    setIsOpen(false);
    router.push(`/?${nextParams.toString()}`);
  }

  return (
    <div className="relative w-full max-w-xs sm:w-64" ref={selectRef}>
      <button type="button" onClick={() => setIsOpen((current) => !current)} className="flex w-full items-center justify-between rounded-full bg-[#121212] px-5 py-3 text-left text-sm font-semibold text-zinc-400">
        <span>{selectedPackType.label}</span>
        <ChevronDown size={16} strokeWidth={2.25} aria-hidden="true" />
      </button>

      {isOpen ? (
        <div className="absolute right-0 z-20 mt-2 w-full overflow-hidden rounded-3xl bg-[#121212] p-1 shadow-[0_4px_4px_rgba(0,0,0,0.35)]">
          {packTypes.map((packType) => (
            <button key={packType.value} type="button" onClick={() => selectPackType(packType.value)} className="block w-full rounded-full px-4 py-3 text-left text-sm font-semibold text-zinc-400 transition hover:bg-neutral-900 hover:text-white">
              {packType.label}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
