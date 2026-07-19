import Header from '../components/Header';
import Footer from '../components/Footer';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function About() {
  useDocumentTitle('Về dự án & Phương pháp luận — UniWay Nghề', 'Tìm hiểu về mô hình Big Five, chỉ số sẵn sàng mở (FDE) và phương pháp đánh giá định hướng nghề nghiệp.');
  
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />
      
      <main className="flex-1 w-full max-w-2xl mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 md:p-8">
            <h1 className="text-3xl font-bold text-slate-900 mb-8">Phương pháp luận & Về chúng tôi</h1>
            
            <section className="mb-10">
              <h2 className="text-xl font-bold text-slate-800 mb-4">Mô hình Big Five là gì?</h2>
              <p className="text-slate-700 mb-4 leading-relaxed">
                Mô hình Big Five (OCEAN) là khung đo lường tâm lý học được công nhận rộng rãi nhất hiện nay trong học thuật. Không chia con người thành các "chiếc hộp" cứng nhắc, Big Five đánh giá mức độ của bạn trên 5 chiều liên tục: Khám phá, Kỷ luật, Kết nối, Đồng hành và Vững vàng.
              </p>
              <p className="text-slate-700 mb-4 leading-relaxed">
                UniWay gọi công cụ này là <strong className="font-semibold text-blue-700">hồ sơ khuynh hướng tự khám phá</strong> thay vì trắc nghiệm chuẩn hoá, vì mục tiêu là giúp bạn tự phản tư và có một điểm neo để tìm hiểu các ngành học, chứ không phải dán nhãn định hình bạn là ai.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-xl font-bold text-slate-800 mb-4">"Mức sẵn sàng với bài toán mở" là gì?</h2>
              <p className="text-slate-700 mb-4 leading-relaxed">
                Trong thời đại AI, năng lực giải bài toán mở đang trở thành kỹ năng sinh tồn. Chỉ số này lấy cảm hứng từ vai trò <strong className="font-semibold italic">Forward-Deployed Engineer (FDE)</strong> — những người không làm việc ở tổng hành dinh mà ra thực địa, nơi dữ liệu lộn xộn và bài toán chưa rõ ràng, để tự tìm cách mang giải pháp công nghệ vào ứng dụng.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-xl font-bold text-slate-800 mb-4">Nguồn dữ liệu & Tiêu chí</h2>
              <p className="text-slate-700 mb-4 leading-relaxed">
                Các nhận định về tác động của AI trong thư viện ngành dựa trên:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-slate-700 mb-4">
                <li>Báo cáo Tương lai Việc làm (Future of Jobs Report) 2025 của Diễn đàn Kinh tế Thế giới (WEF).</li>
                <li>
                  Dữ liệu tái cấu trúc ngành học quốc tế. Đáng chú ý: <br/>
                  <em className="text-slate-600">"Từ năm 2012, các đại học Trung Quốc đã bổ sung khoảng 21.000 chương trình đào tạo và hủy hoặc tạm dừng khoảng 12.000 chương trình" (nguồn: Bộ Giáo dục Trung Quốc, en.moe.gov.cn, 01/2025).</em>
                </li>
                <li>Đề án tuyển sinh các trường đại học tại Việt Nam.</li>
              </ul>
              <p className="text-slate-700 mb-4 leading-relaxed">
                Dữ liệu trên UniWay được rà soát với chu kỳ 6 tháng. Bạn sẽ chỉ nhìn thấy các bản ghi đã được PathFinders phê duyệt (approved) để đảm bảo chất lượng.
              </p>
            </section>

            <section className="mb-10">
              <h2 className="text-xl font-bold text-slate-800 mb-4">Đội PathFinders</h2>
              <p className="text-slate-700 leading-relaxed mb-4">
                Chúng tôi là nhóm dự án độc lập, xây dựng UniWay với mong muốn giúp học sinh THPT, đặc biệt là tại Tây Nguyên, có cái nhìn thực tế hơn về ngành nghề trong kỷ nguyên AI.
              </p>
              <p className="text-slate-700 mb-4">Mọi góp ý xin gửi về: <a href="mailto:contact@pathfinders.vn" className="text-blue-600 hover:underline">contact@pathfinders.vn</a></p>
            </section>

            <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 text-sm text-slate-600">
              <h3 className="font-bold text-slate-800 mb-2">Tuyên bố trách nhiệm</h3>
              <p className="mb-2">UniWay Nghề là công cụ hỗ trợ tự khám phá, không thay thế cho các đánh giá tâm lý chuyên nghiệp. Các dự báo về tác động của AI mang tính tham khảo dựa trên xu hướng hiện tại.</p>
              <p>Mọi kết quả của bạn chỉ được lưu trữ trên thiết bị hiện tại (localStorage) và KHÔNG được gửi lên máy chủ của chúng tôi.</p>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
