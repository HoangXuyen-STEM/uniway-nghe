import { useParams, Link, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import VitalityBadge from '../components/VitalityBadge';
import TaskImpactBar from '../components/TaskImpactBar';
import majorsData from '../data/majors.json';
import catalogData from '../data/major_catalog.json';
import { loadResult } from '../utils/scoring';
import { filterApproved, needsReview } from '../utils/approved';
import { buildTruongLink } from '../utils/truong-link';
import useDocumentTitle from '../hooks/useDocumentTitle';

const catalogName = (id) => catalogData.majors.find(m => m.id === id)?.ten_chuan || id;
const approvedMajors = filterApproved(majorsData.majors);

export default function MajorDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const major = approvedMajors.find(m => m.id === id);
  const result = loadResult();

  useDocumentTitle(
    major ? `Ngành ${major.ten_nganh} thời AI — UniWay` : 'Không tìm thấy ngành',
    major
      ? `Chi tiết ngành ${major.ten_nganh}: tác động của AI, sức sống ngành, phiên bản thực chiến và đường chuyển hướng.`
      : 'Ngành học không tồn tại.'
  );

  if (!major) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-slate-800 mb-4">Không tìm thấy ngành</h1>
            <Link to="/" className="text-blue-600 hover:underline">Về trang chủ</Link>
          </div>
        </main>
      </div>
    );
  }

  const truongUrl = buildTruongLink(major.id, result?.context);
  const dataOld = needsReview(major.updated_at);
  // 🟡/🟠: badge luôn kèm ghi chú nhánh sống khoẻ (SPEC 4.5). Với ke-toan (tai_cau_truc),
  // nội dung nhánh sống khoẻ nằm trong suc_song_ghi_chu, hiển thị ngay cạnh badge.
  const isRestructuringOrShrinking = major.suc_song === 'tai_cau_truc' || major.suc_song === 'thu_hep';

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />

      <main className="flex-1 w-full max-w-3xl mx-auto px-4 py-8">
        <div className="mb-6">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="text-blue-600 hover:underline flex items-center gap-1 text-sm font-medium bg-transparent cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
            Quay lại
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mb-8">
          {/* Mô tả */}
          <div className="p-6 md:p-8 border-b border-slate-100">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
              <h1 className="text-3xl font-bold text-slate-900">{major.ten_nganh}</h1>
              <div className="shrink-0 flex flex-wrap items-center gap-2">
                <VitalityBadge status={major.suc_song} />
                {dataOld && (
                  <span className="inline-flex px-2 py-1 bg-amber-100 text-amber-800 text-xs font-semibold rounded">Dữ liệu cần rà soát</span>
                )}
              </div>
            </div>
            <p className="text-lg text-slate-700 leading-relaxed">{major.mo_ta}</p>
          </div>

          {/* Nhánh sống khoẻ (đi kèm badge 🟡/🟠) */}
          {isRestructuringOrShrinking && (
            <div className="mx-6 md:mx-8 mt-6 bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-xl">
              <h4 className="font-bold text-amber-900 text-sm mb-1">Nhánh vẫn sống khoẻ &amp; hướng đi</h4>
              <p className="text-sm text-amber-800 leading-relaxed">{major.suc_song_ghi_chu}</p>
            </div>
          )}

          {/* Bảng đầu việc + phần con người + phiên bản thực chiến */}
          <div className="p-6 md:p-8 bg-slate-50">
            <h2 className="text-xl font-bold mb-6 text-slate-900">Tác động của AI đến từng đầu việc</h2>
            <div className="mb-8 bg-white p-4 rounded-xl border border-slate-200">
              <TaskImpactBar tasks={major.aiImpact.dau_viec} />
            </div>

            <h3 className="text-lg font-bold mb-3 text-slate-800">Phần con người</h3>
            <p className="text-slate-700 mb-8 leading-relaxed">{major.aiImpact.phan_con_nguoi}</p>

            <div className="bg-blue-50 border border-blue-200 rounded-xl p-5">
              <h3 className="text-lg font-bold mb-2 text-blue-900">Phiên bản thực chiến của ngành này</h3>
              <p className="text-blue-800 leading-relaxed">{major.fde_version}</p>
            </div>
          </div>

          {/* Sức sống + nguồn + đường chuyển hướng + updated_at */}
          <div className="p-6 md:p-8 border-t border-slate-100">
            {!isRestructuringOrShrinking && (
              <>
                <h2 className="text-xl font-bold mb-4">Sức sống ngành</h2>
                <p className="text-slate-700 mb-6 leading-relaxed">{major.suc_song_ghi_chu}</p>
              </>
            )}

            <div className="text-sm text-slate-500 mb-8 bg-slate-50 p-4 rounded-lg">
              <p className="font-semibold mb-2">Nguồn tham khảo:</p>
              <ul className="list-disc pl-5 space-y-1">
                {major.sources?.map((s, idx) => (
                  <li key={idx}>
                    {s.url ? (
                      <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">{s.title}</a>
                    ) : (
                      <span>{s.title}</span>
                    )}
                    {s.accessed_at && <span className="text-slate-400"> — truy cập {s.accessed_at}</span>}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-8">
              <h3 className="text-lg font-bold mb-3">Đường chuyển hướng</h3>
              <div className="flex flex-wrap gap-2">
                {major.duong_chuyen_huong.map(targetId => {
                  const inApp = approvedMajors.find(x => x.id === targetId);
                  return inApp ? (
                    <Link key={targetId} to={`/majors/${targetId}`} className="px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg text-sm transition-colors border border-blue-100">
                      {inApp.ten_nganh}
                    </Link>
                  ) : (
                    <span key={targetId} className="px-3 py-1.5 bg-slate-100 text-slate-600 rounded-lg text-sm border border-slate-200">
                      {catalogName(targetId)}
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col items-center gap-3 mt-10">
              <a
                href={truongUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-auto min-w-[250px]"
              >
                Trường nào đào tạo ngành này?
              </a>
              <p className="text-xs text-slate-400">Cập nhật: {major.updated_at}</p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
