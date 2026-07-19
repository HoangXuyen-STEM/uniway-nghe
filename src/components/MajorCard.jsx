import { Link } from 'react-router-dom';
import VitalityBadge from './VitalityBadge';
import { NHOM_NGANH_LABELS } from '../config';
import { buildTruongLink } from '../utils/truong-link';

export default function MajorCard({ major, context }) {
  const truongUrl = buildTruongLink(major.id, context);
  const groupLabel = NHOM_NGANH_LABELS[major.nhom_nganh] || major.nhom_nganh;

  return (
    <div className="card flex flex-col h-full border-2 hover:border-blue-400 transition-colors">
      <div className="mb-4">
        <div className="flex justify-between items-start gap-2 mb-2">
          <h3 className="font-bold text-lg leading-tight">
            <Link to={`/majors/${major.id}`} className="hover:text-blue-600 transition-colors">
              {major.ten_nganh}
            </Link>
          </h3>
          {major.matchScore !== undefined && (
            <div className="shrink-0 group relative">
              <div className="bg-blue-50 text-blue-700 font-bold px-3 py-1 rounded-full text-sm flex items-center gap-1 border border-blue-100">
                {major.matchScore}
                <svg className="w-3 h-3 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="absolute right-0 w-64 p-2 bg-slate-800 text-white text-xs rounded shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-20 bottom-full mb-2">
                Độ gần giữa hồ sơ tự khám phá của bạn và hồ sơ tham chiếu của ngành — điểm khởi đầu để tìm hiểu, không phải phán quyết về con người bạn.
              </div>
            </div>
          )}
        </div>
        
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <VitalityBadge status={major.suc_song} />
          <span className="inline-flex px-2 py-1 bg-slate-100 text-slate-700 text-xs font-semibold rounded">
            {groupLabel}
          </span>
        </div>

        
        <p className="text-sm text-slate-600 line-clamp-3 mb-4">
          {major.mo_ta}
        </p>
      </div>

      <div className="mt-auto space-y-3">
        <div className="bg-slate-50 p-3 rounded-lg text-sm border border-slate-100">
          <span className="font-semibold text-slate-700 block mb-1">Phần con người còn lại trong ngành:</span>
          <span className="text-slate-600 line-clamp-2">
            {major.aiImpact.phan_con_nguoi}
          </span>
        </div>
        
        <div className="flex gap-2">
          <Link 
            to={`/majors/${major.id}`} 
            className="btn-secondary flex-1 py-2 text-sm"
          >
            Chi tiết
          </Link>
          <a 
            href={truongUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary flex-1 py-2 text-sm"
          >
            Trường đào tạo
          </a>
        </div>
      </div>
    </div>
  );
}
