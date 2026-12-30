import Reveal from "@/components/site/Reveal";

const ORIENTATION = [
  [
    "What we are",
    "A holding company. We own and operate companies rather than sell one single service.",
  ],
  [
    "What we run",
    "Eight companies across federal services, wellness, construction, real estate, housing, dining and hospitality.",
  ],
  [
    "Where we are",
    "Honolulu, Hawaiʻi. Two companies launch January 2027; the rest follow in Phases II to IV.",
  ],
];

export default function OrientationStrip() {
  return (
    <section className="border-y border-[#0F0F12]/10 bg-white">
      <div className="mx-auto grid max-w-[1600px] gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:items-start lg:px-8">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#0F0F12]/40 lg:col-span-3">
          New to Hafiz Group?
        </p>
        <div className="grid gap-6 sm:grid-cols-3 lg:col-span-9">
          {ORIENTATION.map(([title, body], index) => (
            <Reveal key={title} delay={index * 0.07}>
              <p className="text-[13px] font-medium text-[#0F0F12]">{title}</p>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[#0F0F12]/55">{body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}