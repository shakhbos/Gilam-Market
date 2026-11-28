"use client";

import { useState } from "react";

/*
 * Elexus — "Количество" tanlagichi. Figma 100:859-862: label + "• 1 шт
 * • 2 шт • 3 шт", tanlangani qora/qalin, qolganlari kulrang.
 * `max` — faol o'lchamning mavjud soni (CatalogProductDetail hisoblaydi).
 * Egasi qoidasi (2026-11-28): max ≤ 5 — 1..max hammasi ko'rinadi; max > 5 —
 * 1..5 va "… ещё до N шт", bosilsa 6..N oralig'i "− n +" bilan tanlanadi.
 */
const VISIBLE = 5;

export default function CatalogQuantityPicker({
  max,
  value,
  onChange,
}: {
  max: number;
  value: number;
  onChange: (quantity: number) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const limit = Math.max(1, max);
  const options = Array.from({ length: Math.min(limit, VISIBLE) }, (_, i) => i + 1);
  const hasMore = limit > VISIBLE;
  const showStepper = hasMore && (expanded || value > VISIBLE);

  const optionClass = (active: boolean) =>
    active ? "font-semibold text-black" : "text-[#7E7C78] transition-colors duration-150 hover:text-black";

  return (
    <div>
      <p className="text-[14px] uppercase leading-[1.5] text-[#C9C5BF]">
        Количество
      </p>
      <div className="mt-[4px] flex flex-wrap items-center gap-[10px] text-[14px]">
        {options.map((n, i) => (
          <span key={n} className="flex items-center gap-[10px]">
            {i > 0 && <span aria-hidden="true" className="text-[#C9C5BF]">•</span>}
            <button type="button" onClick={() => onChange(n)} aria-pressed={value === n} className={optionClass(value === n)}>
              {n} шт
            </button>
          </span>
        ))}

        {hasMore && (
          <span className="flex items-center gap-[10px]">
            <span aria-hidden="true" className="text-[#C9C5BF]">•</span>
            {showStepper ? (
              <span className="flex items-center gap-[8px]">
                <button
                  type="button"
                  aria-label="Меньше"
                  disabled={value <= VISIBLE + 1}
                  onClick={() => onChange(Math.max(VISIBLE + 1, value - 1))}
                  className="px-[4px] text-[#7E7C78] hover:text-black disabled:opacity-30"
                >
                  −
                </button>
                <button
                  type="button"
                  aria-pressed={value > VISIBLE}
                  onClick={() => value <= VISIBLE && onChange(VISIBLE + 1)}
                  className={optionClass(value > VISIBLE)}
                >
                  {value > VISIBLE ? value : VISIBLE + 1} шт
                </button>
                <button
                  type="button"
                  aria-label="Больше"
                  disabled={value >= limit}
                  onClick={() => onChange(Math.min(limit, Math.max(VISIBLE + 1, value + 1)))}
                  className="px-[4px] text-[#7E7C78] hover:text-black disabled:opacity-30"
                >
                  +
                </button>
                <span className="text-[#C9C5BF]">до {limit}</span>
              </span>
            ) : (
              <button type="button" onClick={() => setExpanded(true)} className={optionClass(false)}>
                … ещё до {limit} шт
              </button>
            )}
          </span>
        )}
      </div>
    </div>
  );
}
