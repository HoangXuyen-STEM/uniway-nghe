export default function LikertScale({ question, selectedValue, onSelect }) {
  const options = [
    { value: 1, label: 'Không giống mình' },
    { value: 2, label: 'Hơi không giống mình' },
    { value: 3, label: 'Bình thường' },
    { value: 4, label: 'Khá giống mình' },
    { value: 5, label: 'Rất giống mình' }
  ];

  return (
    <div className="w-full">
      <h2 id={`question-${question.id}`} className="text-xl font-semibold leading-relaxed mb-8 text-center text-slate-900">
        {question.title}
      </h2>
      
      <div
        className="flex justify-between items-center px-1 sm:px-2 relative"
        role="radiogroup"
        aria-labelledby={`question-${question.id}`}
      >
        {/* Connection line */}
        <div className="absolute left-6 right-6 h-1 bg-slate-200 top-1/2 -translate-y-1/2 z-0 rounded"></div>
        
        {options.map((opt) => (
          <div key={opt.value} className="relative z-10 flex flex-col items-center gap-2">
            <button
              type="button"
              onClick={() => onSelect(opt.value)}
              role="radio"
              aria-checked={selectedValue === opt.value}
              aria-label={`${opt.value} — ${opt.label}`}
              className={`w-12 h-12 rounded-full transition-all duration-200 flex items-center justify-center font-semibold text-lg touch-manipulation
                ${selectedValue === opt.value 
                  ? 'bg-blue-600 text-white scale-110 shadow-md ring-4 ring-blue-100' 
                  : 'bg-white border-2 border-slate-300 text-slate-500 hover:border-blue-400 hover:bg-blue-50'}
              `}
            >
              {opt.value}
            </button>
          </div>
        ))}
      </div>
      <div className="flex justify-between mt-4 text-sm font-medium text-slate-500">
        <span className="w-24 text-left leading-tight">Không giống mình</span>
        <span className="w-24 text-right leading-tight">Rất giống mình</span>
      </div>
    </div>
  );
}
