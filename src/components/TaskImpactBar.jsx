import { AI_IMPACT_LEVELS } from '../config';

export default function TaskImpactBar({ tasks }) {
  return (
    <div className="space-y-3">
      {tasks.map((task, index) => {
        const impact = AI_IMPACT_LEVELS[task.muc_ai];
        return (
          <div key={index} className="flex gap-4 items-center">
            <div className={`w-24 shrink-0 px-2 py-1 rounded text-xs text-center font-medium ${impact.color} text-slate-800`}>
              {impact.text}
            </div>
            <div className="text-sm text-slate-700 flex-1">
              {task.ten}
            </div>
          </div>
        );
      })}
    </div>
  );
}
