import { useMemo, useState } from "react";
import { useReveal } from "@/lib/use-reveal";

type Unit = "metric" | "imperial";

function classify(bmi: number) {
  if (bmi < 18.5) return { label: "Underweight", color: "oklch(0.78 0.14 220)", note: "Focus on caloric surplus and progressive strength." };
  if (bmi < 25) return { label: "Healthy", color: "oklch(0.78 0.17 140)", note: "Maintain with strength + zone-2 conditioning." };
  if (bmi < 30) return { label: "Overweight", color: "oklch(0.82 0.17 70)", note: "Body recomposition with coached programming." };
  return { label: "Obese", color: "oklch(0.65 0.22 30)", note: "Talk to a coach for a sustainable 12-week plan." };
}

export function BmiCalculator() {
  const ref = useReveal<HTMLElement>();
  const [unit, setUnit] = useState<Unit>("metric");
  const [height, setHeight] = useState(175);
  const [weight, setWeight] = useState(72);

  const bmi = useMemo(() => {
    if (unit === "metric") {
      const m = height / 100;
      return m > 0 ? weight / (m * m) : 0;
    }
    return height > 0 ? (weight / (height * height)) * 703 : 0;
  }, [unit, height, weight]);

  const c = classify(bmi || 22);
  const pct = Math.min(100, Math.max(0, ((bmi - 14) / (40 - 14)) * 100));

  return (
    <section ref={ref} id="bmi" className="relative py-28 md:py-36 bg-[var(--surface)]">
      <div className="mx-auto max-w-7xl px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5">
          <p className="reveal-y eyebrow">Body Metrics</p>
          <h2 className="reveal-y mt-4 display-lg">
            Know your<br /><span className="text-gradient-ember">starting line.</span>
          </h2>
          <p className="reveal-y mt-6 text-muted-foreground leading-relaxed max-w-md">
            BMI is one data point — useful as a snapshot. Pair it with a body-composition scan
            for the full picture. Our coaches use both.
          </p>
        </div>

        <div className="reveal-y lg:col-span-7 rounded-[2rem] glass p-8 md:p-10">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-display text-2xl">BMI Calculator</h3>
            <div className="inline-flex rounded-full border border-border p-1 text-xs">
              {(["metric", "imperial"] as Unit[]).map((u) => (
                <button
                  key={u}
                  onClick={() => {
                    setUnit(u);
                    if (u === "imperial") { setHeight(69); setWeight(160); } else { setHeight(175); setWeight(72); }
                  }}
                  className={`px-4 py-1.5 rounded-full uppercase tracking-[0.2em] transition-all ${
                    unit === u ? "bg-foreground text-background" : "text-muted-foreground"
                  }`}
                >
                  {u}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <label className="block">
              <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Height ({unit === "metric" ? "cm" : "in"})
              </span>
              <input
                type="number"
                value={height}
                onChange={(e) => setHeight(Number(e.target.value))}
                className="mt-3 w-full bg-transparent border border-border rounded-xl px-4 py-3 font-display text-3xl focus:border-[var(--ember)] outline-none transition"
              />
              <input
                type="range"
                min={unit === "metric" ? 130 : 50}
                max={unit === "metric" ? 220 : 86}
                value={height}
                onChange={(e) => setHeight(Number(e.target.value))}
                className="mt-3 w-full accent-[var(--ember)]"
              />
            </label>
            <label className="block">
              <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Weight ({unit === "metric" ? "kg" : "lb"})
              </span>
              <input
                type="number"
                value={weight}
                onChange={(e) => setWeight(Number(e.target.value))}
                className="mt-3 w-full bg-transparent border border-border rounded-xl px-4 py-3 font-display text-3xl focus:border-[var(--ember)] outline-none transition"
              />
              <input
                type="range"
                min={unit === "metric" ? 40 : 80}
                max={unit === "metric" ? 180 : 400}
                value={weight}
                onChange={(e) => setWeight(Number(e.target.value))}
                className="mt-3 w-full accent-[var(--ember)]"
              />
            </label>
          </div>

          <div className="mt-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Your BMI</p>
              <p className="font-display text-7xl text-gradient-ember mt-2">{bmi ? bmi.toFixed(1) : "—"}</p>
            </div>
            <div className="md:text-right">
              <span
                className="inline-block px-3 py-1 rounded-full text-xs uppercase tracking-[0.2em]"
                style={{ backgroundColor: `${c.color}25`, color: c.color }}
              >
                {c.label}
              </span>
              <p className="mt-2 text-sm text-muted-foreground max-w-xs">{c.note}</p>
            </div>
          </div>

          <div className="mt-8">
            <div className="relative h-2 rounded-full bg-gradient-to-r from-[oklch(0.78_0.14_220)] via-[oklch(0.78_0.17_140)] via-50% to-[oklch(0.65_0.22_30)]">
              <span
                className="absolute -top-1.5 h-5 w-1 rounded-full bg-foreground transition-all duration-700 ease-[var(--ease-out-expo)]"
                style={{ left: `${pct}%` }}
              />
            </div>
            <div className="mt-3 flex justify-between text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              <span>Under</span><span>Healthy</span><span>Over</span><span>Obese</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
