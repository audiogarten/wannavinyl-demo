"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type VinylKey = "black" | "red" | "gold" | "gray" | "blue" | "white";
type SleeveKey = "black" | "white" | "none";
type WeightKey = "140g" | "180g";
type EditionKey = 100 | 200 | 300;

function readFileAsDataURL(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result));
    r.onerror = reject;
    r.readAsDataURL(file);
  });
}

function formatEUR(n: number) {
  return new Intl.NumberFormat("de-AT", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(n);
}

export default function WannaVinylHomepage() {
  const ACCENT = "#ec1500";
  const [open, setOpen] = useState(false);

  // Uploads
  const [coverImg, setCoverImg] = useState<string | null>(null);
  const [backImg, setBackImg] = useState<string | null>(null); // NEU: Rückseite (für später 3D)
  const [labelImg, setLabelImg] = useState<string | null>(null);
  const [sleeveImg, setSleeveImg] = useState<string | null>(null);

  // Controls
  const [vinylColor, setVinylColor] = useState<VinylKey>("black");
  const [sleeveColor, setSleeveColor] = useState<SleeveKey>("white");
  const [weight, setWeight] = useState<WeightKey>("140g");
  const [edition, setEdition] = useState<EditionKey>(100);

  const vinylBase = useMemo(() => {
const map: Record<VinylKey, string> = {
  black: "#0f0f10",
  red: ACCENT,
  gold: "#c08a10",
  gray: "#5a5a5a",

  // NEU
  blue: "#0047ff",
  white: "#f8f8f8",
};

    return map[vinylColor];
  }, [vinylColor, ACCENT]);

  const sleeveBase = useMemo(() => {
    if (sleeveColor === "white") return "#f0f0f0";
    if (sleeveColor === "black") return "#121212";
    return null;
  }, [sleeveColor]);

  const sleeveBorder = useMemo(() => {
    if (sleeveColor === "white") return "rgba(0,0,0,0.18)";
    if (sleeveColor === "black") return "rgba(255,255,255,0.14)";
    return null;
  }, [sleeveColor]);

  // Demo Preislogik (Placeholder)
const price = useMemo(() => {
  const fixedCost = 800;

  const unitCostMap: Record<EditionKey, { g140: number; g180: number }> = {
    100: { g140: 8, g180: 10 },
    200: { g140: 6.5, g180: 8 },
    300: { g140: 5.5, g180: 7 },
  };

  const weightKey = weight === "180g" ? "g180" : "g140";
  let unitCost = unitCostMap[edition][weightKey];

  // kleine Aufpreise für Sonderfarben
  if (vinylColor === "gold") unitCost += 1.5;
  if (vinylColor === "red" || vinylColor === "blue") unitCost += 1;

  // Sleeve optionaler kleiner Materialaufschlag
  if (sleeveColor !== "none") unitCost += 0.5;

  const total = fixedCost + unitCost * edition;

  return Math.round(total / 10) * 10;
}, [edition, weight, sleeveColor, vinylColor]);


  async function onUpload(
    e: React.ChangeEvent<HTMLInputElement>,
    setter: (v: string | null) => void
  ) {
    const f = e.target.files?.[0];
    if (!f) return;
    const url = await readFileAsDataURL(f);
    setter(url);
  }

  return (
    <div className="relative min-h-screen bg-neutral-950 text-white">
      {/* BACKGROUND */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <img src="/back.png" alt="" className="h-full w-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/95 via-neutral-950/80 to-neutral-950" />
      </div>

      {/* HERO */}
      <section className="px-6 pt-24 pb-28 max-w-6xl mx-auto text-center">
        <img src="/logo.png" alt="WannaVinyl Logo" className="mx-auto w-72 mb-10" />

        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-6xl font-extrabold tracking-tight"
        >
          Verlieb dich in dein <span style={{ color: ACCENT }}>Vinyl</span> – bevor es existiert.
        </motion.h1>

        <p className="mt-8 text-lg text-white/70 max-w-2xl mx-auto">
          Premium Vinyl Drops. Exklusiv gepresst in Österreich. Digital weltweit verteilt.{" "}
          <span style={{ color: ACCENT }} className="font-semibold">
            Made in Austria.
          </span>
        </p>

        <button
          onClick={() => setOpen(true)}
          className="mt-12 rounded-2xl px-12 py-6 text-lg font-semibold shadow-xl transition hover:opacity-95"
          style={{ backgroundColor: ACCENT }}
        >
          Vinyl Atelier öffnen
        </button>
      </section>

      {/* MODAL */}
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/80" onClick={() => setOpen(false)} />

            {/* Dialog */}
            <motion.div
              initial={{ scale: 0.98, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.98, y: 20, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className={[
                "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2",
                "w-[96vw] max-w-[1200px]",
                "h-[92vh] md:h-[90vh]",
                "rounded-3xl",
                "bg-neutral-900 border border-white/10 shadow-2xl overflow-hidden",
              ].join(" ")}
            >
              {/* Header */}
              <div className="flex items-center justify-between gap-4 px-6 md:px-8 py-5 border-b border-white/10">
                <div>
                  <div className="text-xl md:text-2xl font-bold">Vinyl Atelier</div>
                  <div className="text-sm text-white/55">Konfigurieren, verlieben, dann bestellen.</div>
                </div>

                <button
                  onClick={() => setOpen(false)}
                  className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/70 hover:bg-white/10 transition"
                >
                  ✕
                </button>
              </div>

              {/* Content */}
              <div className="h-[calc(100%-68px-86px)] md:h-[calc(100%-76px-86px)] overflow-y-auto">
                <div className="grid lg:grid-cols-2 gap-10 px-6 md:px-8 py-8">
                  {/* LEFT: PREVIEW */}
                  <div className="flex justify-center lg:justify-start">
                    <div className="w-full max-w-[680px]">
                      <div className="text-sm text-white/60 mb-4">Vorschau</div>

                      {/* Preview stage */}
                      <div className="relative w-full aspect-[13/9] overflow-visible">
                        {/* COVER (front) */}
                        <div
                          className="absolute"
                          style={{
                            left: "2%",
                            top: "4%",
                            width: "52%",
                            zIndex: 30,
                          }}
                        >
                          <div
                           className="relative w-full aspect-square overflow-hidden border border-white/10 shadow-2xl bg-neutral-800"

                            style={{
                              backgroundImage: coverImg ? `url(${coverImg})` : undefined,
                              backgroundSize: "cover",
                              backgroundPosition: "center",
                            }}
                          >
                            {!coverImg && (
                              <div
                                className="absolute inset-0 opacity-60"
                                style={{
                                  background:
                                    "radial-gradient(circle at 30% 20%, rgba(255,255,255,0.10), transparent 55%), linear-gradient(135deg, rgba(255,255,255,0.06), transparent)",
                                }}
                              />
                            )}
                            <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/35" />
                          </div>
                        </div>

                        {/* SLEEVE STRIP (between cover and vinyl, only ~1/8 visible and slightly peeking out) */}
                        {sleeveColor !== "none" && (
                          <div
                            className="absolute"
                            style={{
                              // position at cover right edge with tiny “peek”
                              left: "52.8%", // just a hair beyond cover right (2% + 52% = 54%). We keep it subtle.
                              top: "4%",
                              width: "7%", // ~1/8 of cover width visually
                              height: "calc(52% * 1)", // not reliable; use aspect container below
                              zIndex: 20,
                            }}
                          >
                            <div className="relative w-full aspect-[1/4.3] md:aspect-[1/4.6]">
                              {/* Use an absolutely positioned tall strip matching cover height */}
                            </div>
                          </div>
                        )}

                        {/* Sleeve strip actual (fixed height to cover) */}
                        {sleeveColor !== "none" && (
                          <div
                            className="absolute rounded-xl overflow-hidden"
                            style={{
                              left: "52.6%", // minimal out of cover
                              top: "5%",
                              width: "6%", // ~1/8 vibe
                              height: "74%", // same height as cover (because cover is square with width 52% of stage)
                              zIndex: 20,
                              boxShadow: "0 18px 55px rgba(0,0,0,0.40)",
                              border: `1px solid ${sleeveBorder ?? "rgba(255,255,255,0.12)"}`,
                              background: sleeveBase ?? "#f0f0f0",
                            }}
                          >
                            {/* Optional sleeve artwork (cropped into strip) */}
                            {sleeveImg && (
                              <img
                                src={sleeveImg}
                                alt="Sleeve"
                                className="absolute inset-0 w-full h-full object-cover"
                              />
                            )}
{/* Matte Paper Texture */}
<div
  className="absolute inset-0 pointer-events-none"
  style={{
    background: `
      linear-gradient(180deg, rgba(0,0,0,0.08), transparent 30%),
      repeating-linear-gradient(
        0deg,
        rgba(0,0,0,0.02),
        rgba(0,0,0,0.02) 1px,
        transparent 1px,
        transparent 3px
      )
    `,
    mixBlendMode: "multiply",
    opacity: 0.35,
  }}
/>

                            {/* lip hint */}
                            <div
                              className="absolute top-0 left-0 right-0 h-[14%]"
                              style={{
                                background:
                                  sleeveColor === "white"
                                    ? "linear-gradient(to bottom, rgba(0,0,0,0.18), transparent)"
                                    : "linear-gradient(to bottom, rgba(0,0,0,0.40), transparent)",
                              }}
                            />

                            {/* subtle glare */}
                            <div
                              className="absolute inset-0 pointer-events-none"
                              style={{
                                background:
                                  "linear-gradient(120deg, transparent, rgba(255,255,255,0.06), transparent)",
                              }}
                            />
                          </div>
                        )}

                        {/* VINYL (same size as cover, placed to the right so ~50% is behind cover) */}
                        <div
                          className="absolute"
                          style={{
                            left: "36.6%", // = 2% + 52%*0.55 (hard-coded for cross-browser safety)
                            top: "6%",
                            width: "49%", // same as cover
                            zIndex: 10,
                          }}
                        >
                          <div className="relative w-full aspect-square">
                            <div
                              className="absolute inset-0 animate-[spin_12s_linear_infinite] overflow-hidden"
                              style={{
                                borderRadius: "48%", // pressed/chamfered feel
                                background: `
                                  radial-gradient(circle at 30% 30%, rgba(255,255,255,0.18), transparent 45%),
                                  radial-gradient(circle at 70% 70%, rgba(255,255,255,0.08), transparent 55%),
                                  repeating-radial-gradient(circle at center,
                                    rgba(255,255,255,0.06) 0px,
                                    rgba(0,0,0,0.0) 6px,
                                    rgba(0,0,0,0.0) 12px
                                  ),
                                  radial-gradient(circle at center,
                                    ${vinylBase} 0%,
                                    #000 82%
                                  )
                                `,
                                boxShadow:
                                  "inset 0 0 0 7px rgba(255,255,255,0.035), 0 30px 90px rgba(0,0,0,0.6)",
                              }}
                            >
                              {/* marble swirl */}
                              <div
                                className="absolute inset-0 opacity-40 mix-blend-overlay"
                                style={{
                                  background: `
                                    radial-gradient(circle at 20% 40%, rgba(255,255,255,0.35), transparent 60%),
                                    radial-gradient(circle at 80% 60%, rgba(255,255,255,0.18), transparent 65%),
                                    linear-gradient(120deg, rgba(255,255,255,0.10), transparent, rgba(255,255,255,0.14))
                                  `,
                                }}
                              />

                              {/* center label */}
                              <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-[30%] h-[30%] rounded-full bg-neutral-900 border border-white/15 overflow-hidden shadow-lg flex flex-col items-center justify-center text-center">
                                  {labelImg ? (
                                    <img src={labelImg} alt="Label" className="w-full h-full object-cover" />
                                  ) : (
                                    <>
                                      <div className="text-[10px] font-bold text-white/70 px-2">LABEL</div>
                                      <div className="text-[9px] text-white/45 mt-1">
                                        {weight} · {edition}
                                      </div>
                                    </>
                                  )}
                                </div>
                              </div>

                              <div className="absolute left-1/2 top-1/2 w-2.5 h-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/70" />
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="mt-5 text-sm text-white/60">
                        <span className="text-white/80 font-semibold">Konfig:</span>{" "}
                        {weight} · {edition} Stück · Sleeve{" "}
                        {sleeveColor === "none" ? "Kein" : sleeveColor === "white" ? "Weiß" : "Schwarz"}
                      </div>
                    </div>
                  </div>

                  {/* RIGHT: CONTROLS */}
                  <div className="space-y-10">
                    {/* Uploads */}
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                      <div className="text-lg font-bold mb-4">Artwork</div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <div className="text-sm font-semibold text-white/80">Cover (Vorderseite)</div>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => onUpload(e, setCoverImg)}
                            className="mt-3 w-full text-sm text-white/70 file:mr-3 file:rounded-xl file:border-0 file:bg-white/10 file:px-4 file:py-2 file:text-white hover:file:bg-white/20"
                          />
                        </div>

                        <div>
                          <div className="text-sm font-semibold text-white/80">Cover (Rückseite)</div>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => onUpload(e, setBackImg)}
                            className="mt-3 w-full text-sm text-white/70 file:mr-3 file:rounded-xl file:border-0 file:bg-white/10 file:px-4 file:py-2 file:text-white hover:file:bg-white/20"
                          />
                          <div className="mt-2 text-xs text-white/50">
                            Wird später in der 3D-Ansicht sichtbar (Flip/Rotation).
                          </div>
                        </div>

                        <div>
                          <div className="text-sm font-semibold text-white/80">Label</div>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => onUpload(e, setLabelImg)}
                            className="mt-3 w-full text-sm text-white/70 file:mr-3 file:rounded-xl file:border-0 file:bg-white/10 file:px-4 file:py-2 file:text-white hover:file:bg-white/20"
                          />
                        </div>

                        <div>
                          <div className="text-sm font-semibold text-white/80">Sleeve</div>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => onUpload(e, setSleeveImg)}
                            className="mt-3 w-full text-sm text-white/70 file:mr-3 file:rounded-xl file:border-0 file:bg-white/10 file:px-4 file:py-2 file:text-white hover:file:bg-white/20"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Optionen */}
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                      <div className="text-lg font-bold mb-6">Optionen</div>

                      <div className="grid md:grid-cols-2 gap-8">
                        <div>
                          <div className="text-sm font-semibold text-white/80 mb-3">Vinyl Farbe</div>
                          <VinylSwatches accent={ACCENT} value={vinylColor} onChange={setVinylColor} />
                        </div>

                        <div>
                          <div className="text-sm font-semibold text-white/80 mb-3">Sleeve Farbe</div>
                          <SleeveSwatches value={sleeveColor} onChange={setSleeveColor} />
                          <div className="mt-2 text-xs text-white/50">
                            Sleeve wird nur als schmaler Streifen sichtbar (realistisch zwischen Cover & Vinyl).
                          </div>
                        </div>

                        <div>
                          <div className="text-sm font-semibold text-white/80 mb-3">Gewicht</div>
                          <Segmented
                            value={weight}
                            options={[
                              { value: "140g", label: "140g" },
                              { value: "180g", label: "180g" },
                            ]}
                            onChange={(v) => setWeight(v as WeightKey)}
                          />
                        </div>

                        <div>
                          <div className="text-sm font-semibold text-white/80 mb-3">Auflage</div>
                          <Segmented
                            value={String(edition)}
                            options={[
                              { value: "100", label: "100" },
                              { value: "200", label: "200" },
                              { value: "300", label: "300" },
                            ]}
                            onChange={(v) => setEdition(Number(v) as EditionKey)}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Preis */}
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                      <div className="text-lg font-bold mb-2">Preis (Demo)</div>
                      <div className="flex items-end justify-between gap-6">
                        <div>
                          <div className="text-3xl font-extrabold" style={{ color: ACCENT }}>
                            {formatEUR(price)}
                          </div>
                          <div className="text-xs text-white/50 mt-1">Demo-Kalkulation (später echte Kostenlogik).</div>
                        </div>

                        <div className="text-right text-sm text-white/60">
                          <div>{weight}</div>
                          <div>{edition} Stück</div>
                          <div>
                            Sleeve:{" "}
                            {sleeveColor === "none" ? "Kein" : sleeveColor === "white" ? "Weiß" : "Schwarz"}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Back image stored for later */}
                    {backImg && (
                      <div className="text-xs text-white/45">
                        Rückseite gespeichert ✅ (wird später in der 3D-Ansicht verwendet)
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Sticky Footer CTA */}
              <div className="h-[86px] border-t border-white/10 bg-neutral-900/90 backdrop-blur px-6 md:px-8 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <div className="text-xs text-white/50">Gesamt (Demo)</div>
                  <div className="text-xl font-bold truncate">{formatEUR(price)}</div>
                </div>

                <button
                  className="rounded-2xl px-7 py-4 font-semibold shadow-xl transition hover:opacity-95"
                  style={{ backgroundColor: ACCENT }}
                  onClick={() => setOpen(false)}
                >
                  Weiter (Demo)
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="py-10 text-center text-white/40 border-t border-white/10">
        © 2026 WannaVinyl · Exklusiv gepresst in Österreich
      </footer>
    </div>
  );
}

function VinylSwatches({
  value,
  onChange,
  accent,
}: {
  value: VinylKey;
  onChange: (v: VinylKey) => void;
  accent: string;
}) {
const items: { key: VinylKey; bg: string; label: string }[] = [
  { key: "black", bg: "#0f0f10", label: "Schwarz" },
  { key: "red", bg: accent, label: "Rot" },
  { key: "gold", bg: "#c08a10", label: "Gold" },
  { key: "gray", bg: "#5a5a5a", label: "Grau" },

  // NEU
  { key: "blue", bg: "#0047ff", label: "Blau" },
  { key: "white", bg: "#f8f8f8", label: "Weiß" },
];


  return (
    <div className="flex items-center gap-4 flex-wrap">
      {items.map((it) => (
        <button
          key={it.key}
          onClick={() => onChange(it.key)}
          className={[
            "h-12 w-12 rounded-full border border-white/15 transition",
            value === it.key
              ? "ring-2 ring-white/70 ring-offset-2 ring-offset-neutral-900"
              : "opacity-85 hover:opacity-100",
          ].join(" ")}
style={{
  background: it.bg,
  border:
    it.key === "white"
      ? "1px solid rgba(255,255,255,0.35)"
      : undefined,
}}

          aria-label={`Vinyl Farbe ${it.label}`}
          title={it.label}
        />
      ))}
    </div>
  );
}

function SleeveSwatches({
  value,
  onChange,
}: {
  value: SleeveKey;
  onChange: (v: SleeveKey) => void;
}) {
  const items: { key: SleeveKey; label: string; bg: string }[] = [
    { key: "black", label: "Schwarz", bg: "#121212" },
    { key: "white", label: "Weiß", bg: "#f0f0f0" },
    { key: "none", label: "Kein", bg: "linear-gradient(135deg, #2a2a2a, #0f0f0f)" },
  ];

  return (
    <div className="flex items-center gap-4 flex-wrap">
      {items.map((it) => (
        <button
          key={it.key}
          onClick={() => onChange(it.key)}
          className={[
            "h-12 w-12 rounded-full border transition",
            it.key === "white" ? "border-white/25" : "border-white/15",
            value === it.key
              ? "ring-2 ring-white/70 ring-offset-2 ring-offset-neutral-900"
              : "opacity-85 hover:opacity-100",
          ].join(" ")}
          style={{ background: it.bg }}
          aria-label={`Sleeve Farbe ${it.label}`}
          title={it.label}
        />
      ))}
    </div>
  );
}

function Segmented({
  value,
  options,
  onChange,
}: {
  value: string;
  options: { value: string; label: string }[];
  onChange: (v: string) => void;
}) {
  return (
    <div className="inline-flex rounded-2xl border border-white/10 bg-white/5 p-1">
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            onClick={() => onChange(o.value)}
            className={[
              "rounded-2xl px-4 py-2 text-sm font-semibold transition",
              active ? "bg-white/10 text-white" : "text-white/70 hover:text-white",
            ].join(" ")}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
