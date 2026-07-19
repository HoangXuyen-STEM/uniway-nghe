import { getQuestionValue } from '../utils/quizFlow.js';

export default function SituationCard({ question, selectedValue, onSelect }) {
  return (
    <div className="w-full">
      <h2 id={`question-${question.id}`} className="text-xl font-semibold leading-relaxed mb-6 text-slate-900">
        {question.title}
      </h2>
      <div className="flex flex-col gap-3" role="radiogroup" aria-labelledby={`question-${question.id}`}>
        {question.options.map((opt, index) => {
          const val = getQuestionValue(question, opt);
          const isSelected = selectedValue === val;

          return (
            <button
              key={opt.key ?? index}
              type="button"
              onClick={() => onSelect(val)}
              role="radio"
              aria-checked={isSelected}
              className={`min-h-12 p-4 rounded-xl border-2 text-left transition-all touch-manipulation ${
                isSelected 
                  ? 'border-blue-600 bg-blue-50 text-blue-900 shadow-sm' 
                  : 'border-slate-200 bg-white hover:border-blue-300 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <div aria-hidden="true" className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                  isSelected ? 'border-blue-600' : 'border-slate-300'
                }`}>
                  {isSelected && <div className="w-3 h-3 rounded-full bg-blue-600"></div>}
                </div>
                <span className="font-medium leading-relaxed">{opt.text}</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
