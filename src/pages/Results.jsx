import { lazy, Suspense, useMemo, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ArchetypeCard from '../components/ArchetypeCard';
import MajorCard from '../components/MajorCard';
import { loadResult, clearResult, clearProgress } from '../utils/scoring';
import { getArchetypeResult } from '../utils/archetype';
import { matchMajors } from '../utils/matching';
import { downloadShareImage } from '../utils/share-image';
import dimensionsData from '../data/dimensions.json';
import archetypesData from '../data/archetypes.json';
import majorsData from '../data/majors.json';
import { ADVISOR_GPT_URL } from '../config';
import useDocumentTitle from '../hooks/useDocumentTitle';

const RadarProfile = lazy(() => import('../components/RadarProfile'));

export default function Results() {
  useDocumentTitle(
    'Hồ sơ của bạn — UniWay Nghề',
    'Kết quả hồ sơ khuynh hướng tự khám phá và các ngành gần hồ sơ của bạn.'
  );

  const navigate = useNavigate();
  const [result] = useState(() => loadResult());
  const matchedMajors = useMemo(() => {
    if (!result) return [];
    const { primary } = getArchetypeResult(result.profile);
    return matchMajors(result.profile, primary, result.context, majorsData.majors);
  }, [result]);

  if (!result) return <Navigate to="/quiz" replace />;

  const { archetypes, lai, primary } = getArchetypeResult(result.profile);
  const fdeLevel = dimensionsData.fde.levels.find(
    l => result.fdeScore >= l.min && result.fdeScore <= l.max
  );

  const handleRestart = () => {
    clearResult();
    clearProgress();
    navigate('/quiz');
  };

  const handleDownloadImage = () => {
    downloadShareImage({ archetype: primary, profile: result.profile });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />

      <main className="flex-1 w-full max-w-2xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-center mb-8 text-slate-900">Hồ sơ của bạn</h1>

        {/* 1. Kiểu-hình */}
        <section className="mb-8">
          {lai && (
            <div className="bg-amber-50 border border-amber-200 text-amber-900 p-4 rounded-xl text-sm leading-relaxed mb-4">
              {archetypesData.lai.mo_ta_chung}
            </div>
          )}

          <div className="space-y-4">
            {archetypes.map(a => (
              <ArchetypeCard key={a.id} archetype={a} />
            ))}
          </div>

          <p className="text-sm text-slate-500 italic text-center mt-4">
            {archetypesData.dong_co_dinh}
          </p>

          <div className="flex justify-center mt-4">
            <button
              type="button"
              onClick={handleDownloadImage}
              className="btn-secondary flex items-center justify-center gap-2 max-w-xs"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Lưu ảnh chia sẻ
            </button>
          </div>
        </section>

        {/* 2. Radar 5 chiều */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-8">
          <h2 className="text-xl font-bold mb-6 text-slate-900">Hồ sơ 5 chiều</h2>
          <Suspense fallback={<div className="h-64 animate-pulse rounded-xl bg-slate-100" aria-label="Đang tải biểu đồ" />}>
            <RadarProfile profile={result.profile} />
          </Suspense>
        </section>

        {/* 3. Mức sẵn sàng với bài toán mở */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-8">
          <h2 className="text-xl font-bold mb-4 text-slate-900">{dimensionsData.fde.name}</h2>
          <div className="mb-4">
            <div className="flex justify-between text-sm font-medium mb-2">
              <span className="text-slate-500">Mức điểm: {result.fdeScore}/12</span>
              <span className="text-blue-700 font-bold">{fdeLevel?.name}</span>
            </div>
            <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-400 to-blue-600"
                style={{ width: `${(result.fdeScore / 12) * 100}%` }}
              ></div>
            </div>
          </div>
          <div className="bg-blue-50 text-blue-900 p-4 rounded-xl text-sm leading-relaxed border border-blue-100">
            {fdeLevel?.message}
          </div>
        </section>

        {/* 4. Ngành gần hồ sơ */}
        <section className="mb-8">
          <h2 className="text-xl font-bold mb-2 text-slate-900">Ngành gần hồ sơ của bạn</h2>
          <p className="text-slate-600 mb-6 text-sm">Sắp theo độ gần hồ sơ và tổ hợp môn bạn chọn.</p>

          <div className="grid gap-4 md:grid-cols-2">
            {matchedMajors.map(major => (
              <MajorCard key={major.id} major={major} context={result.context} />
            ))}
          </div>
        </section>

        {/* 5. Nhắc học phí (trung tính) nếu c_hp ≠ Chưa rõ */}
        {result.context?.c_hp && result.context.c_hp !== 'chua_ro' && (
          <div className="bg-white border border-slate-200 rounded-xl p-4 text-sm text-slate-600 mb-8 flex items-start gap-3 shadow-sm">
            <svg className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            <p>
              Bạn đã cho biết khoảng học phí phù hợp. Khi xem trường bên UniWay Trường, bạn có thể lọc theo học phí ở đó — hồ sơ tự khám phá này không dùng học phí để loại ngành nào.
            </p>
          </div>
        )}

        {/* 6. Hỏi sâu hơn + làm lại */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center mb-12">
          {ADVISOR_GPT_URL && (
            <a
              href={ADVISOR_GPT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary flex items-center justify-center gap-2 max-w-xs"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
              </svg>
              Hỏi sâu hơn với UniWay Advisor
            </a>
          )}

          <button
            type="button"
            onClick={handleRestart}
            className="btn-primary flex items-center justify-center gap-2 max-w-xs bg-slate-800 hover:bg-slate-900"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 7.89H18" />
            </svg>
            Làm lại từ đầu
          </button>
        </div>

        {/* 7. Disclaimer */}
        <div className="border-t border-slate-200 pt-8 mt-8 text-sm text-slate-500 text-center">
          <p className="mb-2"><strong>Lưu ý:</strong> Đây là công cụ tham khảo, không phải phán quyết cuối cùng.</p>
          <p>Hãy trao đổi kết quả này với thầy cô, chuyên gia tư vấn hoặc cha mẹ.</p>
          <p className="mt-4"><Link to="/about" className="text-blue-600 hover:underline font-medium">Tìm hiểu về phương pháp</Link></p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
