import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import dimensionsData from '../data/dimensions.json';

export default function RadarProfile({ profile }) {
  const data = [
    { subject: 'Khám phá', A: profile.O, fullMark: 100 },
    { subject: 'Kỷ luật', A: profile.C, fullMark: 100 },
    { subject: 'Kết nối', A: profile.E, fullMark: 100 },
    { subject: 'Đồng hành', A: profile.A, fullMark: 100 },
    { subject: 'Vững vàng', A: profile.S, fullMark: 100 },
  ];

  return (
    <div className="w-full">
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
            <PolarGrid stroke="#e2e8f0" />
            <PolarAngleAxis dataKey="subject" tick={{ fill: '#475569', fontSize: 12, fontWeight: 500 }} />
            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
            <Radar name="Hồ sơ" dataKey="A" stroke="#2563eb" fill="#3b82f6" fillOpacity={0.5} />
          </RadarChart>
        </ResponsiveContainer>
      </div>
      
      <div className="mt-4 space-y-3">
        {dimensionsData.dimensions.map((dim) => (
          <div key={dim.id} className="flex items-start gap-3 text-sm">
            <div className="w-8 shrink-0 text-center font-bold text-blue-600">{profile[dim.id]}</div>
            <div>
              <span className="font-semibold">{dim.name}:</span> <span className="text-slate-600">{dim.description}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
