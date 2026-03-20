import { ImageIcon } from "lucide-react";

// Placeholder slots — replace with real before/after image pairs
const placeholderPairs = [
  { id: 1, label: "Garage Deep Clean" },
  { id: 2, label: "Concrete Floor Scrub & Seal" },
  { id: 3, label: "Move-Out Clean" },
];

function ImagePlaceholder({ label, type }: { label: string; type: "Before" | "After" }) {
  const isAfter = type === "After";
  return (
    <div
      className={`relative aspect-[4/3] rounded-xl flex flex-col items-center justify-center gap-3 border-2 border-dashed ${
        isAfter
          ? "bg-brand-orange/5 border-brand-orange/30"
          : "bg-brand-dark-3/30 border-brand-dark-3"
      }`}
    >
      <ImageIcon
        size={32}
        className={isAfter ? "text-brand-orange/50" : "text-slate-600"}
      />
      <div className="text-center">
        <p
          className={`text-xs font-bold uppercase tracking-widest mb-1 ${
            isAfter ? "text-brand-orange" : "text-slate-500"
          }`}
        >
          {type}
        </p>
        <p className="text-slate-500 text-xs">{label}</p>
      </div>
      {/* Placeholder label ribbon */}
      <div
        className={`absolute top-3 left-3 text-xs font-bold px-2 py-1 rounded ${
          isAfter
            ? "bg-brand-orange text-white"
            : "bg-brand-dark-3 text-slate-400"
        }`}
      >
        {type}
      </div>
    </div>
  );
}

export default function Gallery() {
  return (
    <section id="gallery" className="section-padding bg-brand-dark-2">
      <div className="container-max">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="section-subheading">Before &amp; After</p>
          <h2 className="section-heading mb-4">
            The Reed Difference
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            The proof is in the results. Real photos from real jobs — coming
            soon as we build our portfolio.
          </p>
        </div>

        {/* Placeholder grid */}
        <div className="space-y-10">
          {placeholderPairs.map((pair) => (
            <div key={pair.id}>
              <p className="text-slate-400 text-sm font-medium mb-4 uppercase tracking-widest">
                {pair.label}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <ImagePlaceholder label={pair.label} type="Before" />
                <ImagePlaceholder label={pair.label} type="After" />
              </div>
            </div>
          ))}
        </div>

        {/* Notice */}
        <div className="mt-12 text-center">
          <div className="inline-block bg-brand-dark border border-brand-dark-3 rounded-xl px-6 py-4 text-slate-400 text-sm">
            📸 Real before &amp; after photos will be added here once available.
          </div>
        </div>
      </div>
    </section>
  );
}
