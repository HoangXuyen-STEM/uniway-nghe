export default function ArchetypeCard({ archetype }) {
  return (
    <div className="card overflow-hidden relative bg-gradient-to-br from-blue-50 to-white">
      <div className="absolute -top-4 -right-4 text-8xl opacity-10 select-none" aria-hidden="true">
        {archetype.icon}
      </div>

      <div className="relative z-10">
        <div className="text-4xl mb-4" aria-hidden="true">{archetype.icon}</div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">{archetype.ten}</h2>
        <p className="text-blue-700 font-medium mb-4">{archetype.mo_ta_ngan}</p>

        <p className="text-slate-700 leading-relaxed text-sm mb-6">
          {archetype.mo_ta_dai}
        </p>

        <div className="bg-white/60 p-4 rounded-xl border border-slate-100">
          <h3 className="text-sm font-bold text-slate-900 mb-2 flex items-center gap-2">
            <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Thế mạnh thời đại AI
          </h3>
          <p className="text-sm text-slate-700">{archetype.the_manh_thoi_ai}</p>
        </div>
      </div>
    </div>
  );
}
