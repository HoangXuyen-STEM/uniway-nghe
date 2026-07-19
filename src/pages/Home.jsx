import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { QUIZ_DURATION_TEXT } from '../config';

export default function Home() {
  useDocumentTitle(
    'UniWay Nghề — Khám phá bản thân thời đại AI',
    'Hồ sơ khuynh hướng tự khám phá, thiết kế dựa trên năm chiều của mô hình Big Five. Xem tác động của AI đến các ngành học và sức sống ngành.'
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 max-w-xl mx-auto w-full px-4 py-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium mb-6 border border-blue-100">
            <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
            Dự án PathFinders
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mb-6 leading-tight">
            Hiểu mình trước — <br/>chọn ngành sau
          </h1>
          
          <p className="text-lg text-slate-600 mb-8 leading-relaxed max-w-md mx-auto">
            Khám phá xem bạn là ai trong thời đại AI, và đâu là những ngành học thực sự dành cho bạn.
          </p>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 mb-8 text-left">
            <h2 className="font-semibold text-slate-900 mb-2">Về công cụ này</h2>
            <p className="text-slate-600 mb-4">
              Đây là <strong className="font-semibold text-slate-800">Hồ sơ khuynh hướng tự khám phá, thiết kế dựa trên năm chiều của mô hình Big Five</strong>.
            </p>
            <div className="flex items-center gap-4 text-sm text-slate-500 font-medium">
              {QUIZ_DURATION_TEXT && (
                <div className="flex items-center gap-1.5">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  {QUIZ_DURATION_TEXT}
                </div>
              )}
              <div className="flex items-center gap-1.5">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
                27 câu hỏi
              </div>
            </div>
          </div>
          
          <Link to="/quiz" className="btn-primary inline-block text-lg shadow-lg shadow-blue-200 hover:-translate-y-0.5 transform transition-all duration-200">
            Bắt đầu
          </Link>
        </div>

        <div className="space-y-4">
          <div className="card bg-slate-50 border-transparent hover:border-slate-200 transition-colors">
            <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-4">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            </div>
            <h3 className="font-bold text-lg mb-2">Định vị kiểu-hình</h3>
            <p className="text-slate-600 text-sm">Xác định bạn thuộc 1 trong 8 kiểu-hình năng lực, dựa trên những ưu thế tự nhiên của bạn.</p>
          </div>
          
          <div className="card bg-slate-50 border-transparent hover:border-slate-200 transition-colors">
            <div className="w-10 h-10 bg-green-100 text-green-600 rounded-xl flex items-center justify-center mb-4">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
            </div>
            <h3 className="font-bold text-lg mb-2">Phân tích chuyên sâu</h3>
            <p className="text-slate-600 text-sm">Cung cấp báo cáo "độ gần hồ sơ" giữa bạn và yêu cầu thực tế của từng ngành học.</p>
          </div>
          
          <div className="card bg-slate-50 border-transparent hover:border-slate-200 transition-colors">
            <div className="w-10 h-10 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center mb-4">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            </div>
            <h3 className="font-bold text-lg mb-2">Tác động của AI</h3>
            <p className="text-slate-600 text-sm">Cho biết ngành học sẽ thay đổi thế nào trong 5 năm tới dưới sự phát triển của trí tuệ nhân tạo.</p>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
