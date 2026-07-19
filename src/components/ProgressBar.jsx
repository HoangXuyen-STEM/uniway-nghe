const SECTION_META = {
  A: { name: 'Khám phá', color: 'bg-blue-600' },
  B: { name: 'Tình huống', color: 'bg-violet-600' },
  C: { name: 'Bối cảnh', color: 'bg-amber-500' }
};

export default function ProgressBar({ current, total, section, sections }) {
  const currentMeta = SECTION_META[section];
  const answeredTotal = sections.reduce((sum, item) => sum + item.answered, 0);

  return (
    <div className="w-full" aria-label="Tiến trình hồ sơ tự khám phá">
      <div className="flex justify-between text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wide">
        <span>{currentMeta?.name} ({['A', 'B', 'C'].indexOf(section) + 1}/3)</span>
        <span>Câu {current}/{total}</span>
      </div>
      <div
        className="grid grid-cols-[20fr_4fr_3fr] gap-1.5"
        role="progressbar"
        aria-valuemin="0"
        aria-valuemax={total}
        aria-valuenow={answeredTotal}
      >
        {sections.map(item => {
          const meta = SECTION_META[item.section];
          const percent = item.total ? (item.answered / item.total) * 100 : 0;
          return (
            <div key={item.section} className="h-2.5 bg-slate-200 rounded-full overflow-hidden" title={`${meta.name}: ${item.answered}/${item.total}`}>
              <div
                className={`h-full ${meta.color} transition-[width] duration-300 ease-out`}
                style={{ width: `${percent}%` }}
              />
            </div>
          );
        })}
      </div>
      <p className="sr-only">Đã trả lời {answeredTotal} trên {total} câu.</p>
    </div>
  );
}
