"use client";

import { useMemo, useState } from "react";

const GRASS_PRESETS = [
  "Sweet Savannah Blend",
  "Morning Dew Medley",
  "Sunset Crunch",
  "Herbal Harmony"
];

export function LionScene() {
  const [chewIntensity, setChewIntensity] = useState(2);
  const [selectedBlend, setSelectedBlend] = useState(0);

  const chewDuration = useMemo(() => `${(4 / chewIntensity).toFixed(2)}s`, [
    chewIntensity
  ]);

  return (
    <section className="mx-auto flex w-full max-w-5xl flex-col gap-16 px-6 py-12">
      <div className="grid gap-10 lg:grid-cols-[2fr,1fr] lg:items-center">
        <div>
          <h1 className="text-4xl font-display text-slate-900 sm:text-5xl">
            The Lion Who{" "}
            <span className="text-savannah-grass">Craves Green</span>
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            Not every king of the savannah hunts. Some cultivate. Tinker with
            the grazing ritual below to see how our lion enjoys a mindful plate
            of freshly foraged greens.
          </p>
          <div className="mt-8 flex flex-col gap-6 rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-lg backdrop-blur">
            <div>
              <label
                htmlFor="chewIntensity"
                className="flex items-center justify-between text-sm font-semibold text-slate-500"
              >
                Chew Intensity
                <span className="text-base text-slate-700">
                  {chewIntensity.toFixed(1)}×
                </span>
              </label>
              <input
                id="chewIntensity"
                type="range"
                min={0.5}
                max={4}
                step={0.1}
                value={chewIntensity}
                onChange={(event) =>
                  setChewIntensity(parseFloat(event.target.value))
                }
                className="mt-3 w-full accent-savannah-grass"
              />
              <p className="mt-2 text-sm text-slate-500">
                Faster chewing shortens the mindful graze, but don&apos;t rush
                the flavor.
              </p>
            </div>
            <div>
              <span className="text-sm font-semibold text-slate-500">
                Forage Pairing
              </span>
              <div className="mt-3 grid grid-cols-2 gap-3">
                {GRASS_PRESETS.map((blend, index) => (
                  <button
                    key={blend}
                    type="button"
                    onClick={() => setSelectedBlend(index)}
                    className={`rounded-2xl border px-3 py-2 text-sm font-medium transition ${
                      selectedBlend === index
                        ? "border-savannah-grass bg-savannah-grass/20 text-slate-900"
                        : "border-slate-200 bg-white/40 text-slate-500 hover:border-slate-300"
                    }`}
                  >
                    {blend}
                  </button>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 text-sm text-slate-600">
              <strong className="block font-display text-base text-slate-900">
                Tasting Notes
              </strong>
              {selectedBlend === 0 && (
                <p>
                  Bright hints of meadow mint with a honeydew finish. Pairs
                  well with serene sunsets.
                </p>
              )}
              {selectedBlend === 1 && (
                <p>
                  Crisp mountain air captured in every blade. Dewy freshness to
                  start a balanced morning.
                </p>
              )}
              {selectedBlend === 2 && (
                <p>
                  Toasted sweetness kissed by the evening sun. Comfort food for
                  herbivore-curious royalty.
                </p>
              )}
              {selectedBlend === 3 && (
                <p>
                  Aromatic sagebrush aromatics meet velvety greens. Crafted for
                  contemplative twilight grazing.
                </p>
              )}
            </div>
          </div>
        </div>
        <div
          className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-t from-savannah-grass/50 via-savannah-sky to-savannah-sky shadow-2xl"
          style={
            {
              "--chew-duration": chewDuration
            } as React.CSSProperties
          }
        >
          <div className="absolute inset-x-6 bottom-8 top-6 rounded-[2rem] bg-white/60 p-4 backdrop-blur">
            <LionIllustration />
          </div>
        </div>
      </div>
      <div className="grid gap-6 rounded-3xl border border-slate-200 bg-white/70 p-8 shadow-lg sm:grid-cols-3">
        <div>
          <h2 className="font-display text-xl text-slate-900">
            Grazing Ritual
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Stretch, breathe, and listen to the wind before the first bite. A
            calm lion digests wisdom along with nutrients.
          </p>
        </div>
        <div>
          <h2 className="font-display text-xl text-slate-900">
            Nutrient Focus
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Chlorophyll smoothies boost mane sheen. Add edible flowers for
            micronutrients and photogenic plating.
          </p>
        </div>
        <div>
          <h2 className="font-display text-xl text-slate-900">
            Savanna Harmony
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Rotational grazing keeps the ecosystem thriving. A mindful lion
            shares with gazelles and grasshoppers alike.
          </p>
        </div>
      </div>
    </section>
  );
}

function LionIllustration() {
  return (
    <svg
      viewBox="0 0 300 360"
      role="img"
      aria-labelledby="lion-title lion-desc"
      className="h-full w-full"
    >
      <title id="lion-title">Lion enjoying a bowl of grass</title>
      <desc id="lion-desc">
        Illustration of a lion serenely chewing a bowl of vibrant grass.
      </desc>
      <defs>
        <linearGradient
          id="maneGradient"
          x1="0%"
          y1="0%"
          x2="0%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#f4a259" />
          <stop offset="100%" stopColor="#d16b1f" />
        </linearGradient>
        <linearGradient id="grassGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#6dc36d" />
          <stop offset="100%" stopColor="#3f9142" />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width="300" height="360" fill="#f9f6ed" rx="36" />
      <g transform="translate(30, 40)">
        <ellipse
          cx="120"
          cy="260"
          rx="120"
          ry="36"
          fill="rgba(95, 77, 48, 0.1)"
        />
        <g id="lion-body" transform="translate(20, 40)">
          <ellipse
            cx="120"
            cy="140"
            rx="98"
            ry="90"
            fill="url(#maneGradient)"
          />
          <circle cx="120" cy="120" r="72" fill="#f5d6a1" />
          <g transform="translate(68, 82)">
            <circle cx="20" cy="20" r="16" fill="#fff" />
            <circle cx="20" cy="20" r="9" fill="#5b3521" />
            <circle cx="20" cy="20" r="5" fill="#2a1b15" />
          </g>
          <g transform="translate(132, 82)">
            <circle cx="20" cy="20" r="16" fill="#fff" />
            <circle cx="20" cy="20" r="9" fill="#5b3521" />
            <circle cx="20" cy="20" r="5" fill="#2a1b15" />
          </g>
          <path
            d="M120 160c10 0 18-6 18-14 0-6-4-12-18-12s-18 6-18 12c0 8 8 14 18 14z"
            fill="#5c3d2e"
            className="lion-mouth"
          />
          <path
            d="M120 136c-12 0-24-8-24-20 0-2 1-4 3-4 3 0 7 10 21 10s18-10 21-10c2 0 3 2 3 4 0 12-12 20-24 20z"
            fill="#f4c483"
          />
          <circle cx="90" cy="118" r="6" fill="#f08a24" />
          <circle cx="150" cy="118" r="6" fill="#f08a24" />
          <path
            d="M84 70c12-18 36-18 48 0"
            stroke="#5b3521"
            strokeWidth="6"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M156 70c-12-18-36-18-48 0"
            stroke="#5b3521"
            strokeWidth="6"
            strokeLinecap="round"
            fill="none"
          />
          <g transform="translate(30, 180)">
            <rect
              x="30"
              y="0"
              width="180"
              height="80"
              rx="32"
              fill="#f3e9cf"
            />
            <path
              d="M60 26c-12 8-18 22-18 22s14-6 26-2c12 4 22 18 22 18s12-14 28-16c16-2 28 6 28 6s12-16 24-20c12-4 34 6 34 6s-6-18-22-24c-16-6-34-2-34-2s-12-12-30-12c-18 0-30 12-30 12s-16-2-28 12z"
              fill="url(#grassGradient)"
            />
            <path
              d="M120 30c-6 16-6 34-6 34s10-12 16-18c6-6 18-10 18-10s-12-8-20-6c-8 2-8 0-8 0z"
              fill="#4f9d4a"
            />
            <path
              d="M96 34c-4 10-4 22-4 22s6-8 10-12c4-4 10-6 10-6s-6-6-12-4c-6 2-4 0-4 0z"
              fill="#5fbf57"
            />
          </g>
        </g>
      </g>
    </svg>
  );
}
