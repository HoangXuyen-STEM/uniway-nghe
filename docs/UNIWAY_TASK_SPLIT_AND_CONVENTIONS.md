# UNIWAY — PHÂN CÔNG CLAUDE × SOL & BỘ QUY ƯỚC CHUNG (v1.2)

| | |
|---|---|
| **Tài liệu** | Phân công Claude × Sol & bộ quy ước chung |
| **Phiên bản** | v1.2 |
| **Ngày** | 2026-07-10 |
| **Người soạn** | Claude · **Người review:** Sol (R2-01, R2-02) · **Duyệt:** PO |
| **Trạng thái** | APPROVED |

> **Changelog v1.2:** [R2-01] bổ sung khối metadata; tham chiếu phiên bản đổi thành "phiên bản hiện hành". [R2-02] hồi tố quyết định PO vào nguồn luật: A1.2 (schema tuyển sinh dùng khối kiểm chứng chung) và A1.3 (phạm vi hai tầng).

> **Tu chính v1.1 (PO duyệt 2026-07-10):** Bổ sung quy tắc áp dụng A2 — **tên chuẩn đầy đủ bắt buộc ở lần giới thiệu ĐẦU TIÊN trên mỗi trang/tài liệu; các lần nhắc sau được rút gọn ("hồ sơ tự khám phá", "quiz"); nút bấm/CTA dùng động từ trung tính ("Bắt đầu", "Làm ngay") không cần chứa tên chuẩn.** QA quét chuỗi cấm vẫn áp dụng toàn văn bản; quét chuỗi bắt buộc chỉ áp dụng cho lần giới thiệu đầu tiên mỗi trang.

> **Mục đích:** Chia việc giữa hai AI đồng hành (Claude — technical co-founder, Sol — reviewer/QA) sao cho các tài liệu soạn riêng biệt vẫn khớp nhau tuyệt đối.
> **Trọng tài & người duyệt cuối:** Xuyen (Product Owner). Không tài liệu nào có hiệu lực khi chưa có duyệt của PO.
> **Cách dùng:** Mục A + B + C gửi cho cả hai AI. Mục D là phần bàn giao riêng cho Sol (dán trực tiếp vào ChatGPT).

---

## A. CÁC QUYẾT ĐỊNH ĐÃ KHOÁ (LOCKED — không AI nào được tự thay đổi)

Mọi tài liệu của cả Claude và Sol phải tuân thủ nguyên văn các quyết định sau. Muốn thay đổi → nêu đề xuất cho PO, chỉ sửa sau khi PO duyệt.

### A1. Kiến trúc dữ liệu
1. **`major_catalog.json` là nguồn sự thật duy nhất** về ID ngành, đặt trong repo riêng hoặc thư mục dùng chung; `major_ids.md` là bản đọc cho người, SINH TỰ ĐỘNG từ JSON, không viết tay.
2. **Schema tuyển sinh** là danh sách bản ghi (không phải một số/năm):
```json
"tuyen_sinh": [
  { "year": 2025, "method": "diem_thi_thpt", "subject_group": "A00",
    "score": 26.8, "scale": 30, "program": "chuong_trinh_chuan",
    "sources": [{ "title": "...", "url": "...", "accessed_at": "YYYY-MM-DD" }],
    "updated_at": "YYYY-MM-DD", "reviewed_by": "...", "review_status": "draft | reviewed | approved" }
]
```
Giá trị chuẩn `method`: `diem_thi_thpt | hoc_ba | danh_gia_nang_luc | xet_tuyen_ket_hop`. Giá trị chuẩn `scale`: `30 | 40 | 1200 | 150 | khac`.
3. **Khối kiểm chứng đầy đủ** áp dụng cho DỮ LIỆU KHẲNG ĐỊNH SỰ THẬT: record trong majors.json, thông tin chung cấp trường trong schools.json, và TỪNG bản ghi tuyen_sinh. **Metadata nhẹ** (`updated_at`, `review_status`) áp dụng cho dữ liệu định danh: record trong major_catalog.json và record nganh_hoc trong schools.json (PO duyệt 2026-07-10). Quy tắc "chỉ render approved" áp dụng mọi tầng. Khối kiểm chứng đầy đủ:
```json
"sources": [{ "title": "...", "url": "...", "accessed_at": "YYYY-MM-DD" }],
"updated_at": "YYYY-MM-DD",
"reviewed_by": "tên người duyệt",
"review_status": "draft | reviewed | approved"
```
4. **Công cụ Vừa sức chỉ so sánh khi trùng cả ba:** `method` + `subject_group` + `scale`. Khác bất kỳ yếu tố nào → hiển thị "Không đủ dữ liệu để so sánh", tuyệt đối không quy đổi gần đúng.
5. **Site Nghề KHÔNG lọc/loại ngành theo học phí.** Câu hỏi tài chính trong quiz chỉ dùng để chuyển tiếp ngữ cảnh sang site Trường.

### A2. Thuật ngữ hiển thị (dùng NGUYÊN VĂN trong mọi tài liệu và giao diện)
| Khái niệm | Cách gọi CHUẨN | Cách gọi BỊ CẤM |
|---|---|---|
| Quiz | "Hồ sơ khuynh hướng tự khám phá, thiết kế dựa trên năm chiều của mô hình Big Five" | "trắc nghiệm Big Five", "bài đo Big Five", "trắc nghiệm tâm lý" |
| Mức khớp ngành | "độ gần hồ sơ" | "% phù hợp", "tỷ lệ đỗ/hợp" |
| Chỉ số FDE (hiển thị) | "Mức sẵn sàng với bài toán mở" | "FDE" ở giao diện chính (chỉ được giải thích ở trang phương pháp) |
| 3 nhóm Vừa sức | "Tham khảo an toàn" / "Cân nhắc phù hợp" / "Có thể thử sức" — kèm khái niệm "khoảng tham chiếu" | "An toàn/Vừa tầm/Với cao", "xác suất đỗ", "chắc đậu" |
| Review | "Chia sẻ đã được PathFinders kiểm duyệt" | "sinh viên thật đánh giá", "review xác thực" |
| 4 mức sức sống ngành | 🟢 Đang mở rộng / 🔵 Ổn định / 🟡 Đang tái cấu trúc / 🟠 Đang thu hẹp | "ngành chết", "ngành hết thời", "sắp bị xoá" |
| 5 chiều + kiểu-hình | Khám phá, Kỷ luật, Kết nối, Đồng hành, Vững vàng; 8 archetype giữ tên đã duyệt | tên MBTI, tên Holland |

### A3. Dẫn chứng & dữ kiện
1. **Dẫn chứng Trung Quốc — phiên bản CHUẨN duy nhất được dùng:** "Từ năm 2012, các đại học Trung Quốc đã bổ sung khoảng 21.000 chương trình đào tạo và hủy hoặc tạm dừng khoảng 12.000 chương trình" (nguồn: Bộ Giáo dục Trung Quốc, en.moe.gov.cn, 01/2025). CẤM dùng: mốc "2021–2025", con số "12.200", "10.200", ">30% điều chỉnh".
2. **4 record trong `majors.json` phải đính chính theo A3.1:** `quan-tri-kinh-doanh`, `ngon-ngu-anh`, `tri-tue-nhan-tao`, `ky-thuat-co-dien-tu` (trường `suc_song_ghi_chu`).
3. Số liệu không có nguồn kiểm chứng được → không đưa vào tài liệu; ghi "[cần nguồn]" và báo PO.

### A4. Quyền riêng tư (áp dụng người dùng vị thành niên)
1. Site Nghề: zero dữ liệu cá nhân, kết quả chỉ lưu localStorage (giữ nguyên).
2. Form chia sẻ site Trường: **bút danh** (không họ tên thật), **không thu email**, năm nhập học + ngành giữ lại; IP chỉ lưu **dạng băm** phục vụ chống spam, **tự xoá sau 30 ngày**; công bố chính sách dữ liệu ngắn gọn ngay tại form.
3. Trang admin: password qua env variable + rate limit; không hiển thị IP thô.

### A5. Quy ước phiên bản & đặt tên file
- Tài liệu kiến trúc: `TEN_TAI_LIEU_V{n}.md` — tăng n khi thay đổi phá vỡ tương thích.
- Trạng thái ghi ở đầu file: `DRAFT → REVIEWED (bởi AI kia) → APPROVED (bởi PO)`.
- Mọi tài liệu mở đầu bằng khối: tên, phiên bản, ngày, người soạn, người review, trạng thái, và dòng "Tuân thủ UNIWAY_TASK_SPLIT_AND_CONVENTIONS phiên bản hiện hành (ghi rõ số phiên bản)".

---

## B. PHÂN CÔNG

### B1. Claude (technical co-founder — giữ context gốc, tác giả spec)
| # | Sản phẩm | Nội dung chính | Hạn logic |
|---|---|---|---|
| C1 | `UNIWAY_SHARED_DATA_CONTRACT_V1.md` | Schema major_catalog.json + script sinh major_ids.md; schema tuyen_sinh; khối sources/review_status; chính sách dữ liệu review; phụ lục đính chính Trung Quốc | Trước mọi tài liệu khác |
| C2 | `SPEC_UNIWAY_NGHE_V4.md` | Cập nhật theo A2 (định vị quiz, độ gần hồ sơ, tên FDE mới), bỏ lọc học phí, lộ trình mới có Chặng 0–1 | Sau C1 |
| C3 | `SPEC_UNIWAY_TRUONG_V3.md` | Schema tuyển sinh mới, logic Vừa sức theo A1.4, 3 nhóm tên mới, form review theo A4, review lùi về Chặng 4 | Sau C1 |
| C4 | `majors.json` bản vá P1-v1.1 | Đính chính 4 record theo A3 | Song song C2 |

### B2. Sol (reviewer/QA — góc nhìn độc lập, không bị thiên kiến tác giả)
| # | Sản phẩm | Nội dung chính | Hạn logic |
|---|---|---|---|
| S1 | `UNIWAY_FIDS_KIT_V1.md` | Kit kiểm chứng Chặng 0: kịch bản phỏng vấn học sinh, 3 tình huống thử cho nhóm Nghề + 3 cho nhóm Trường, phiếu quan sát, tiêu chí "vấn đề được xác nhận" để PO quyết định khoá spec | Làm ngay — Chặng 0 chạy trước khi code |
| S2 | Cross-review C1, C2, C3 | Soát tính nhất quán với mục A, chỉ ra mâu thuẫn giữa hai spec, lỗ hổng logic Vừa sức | Sau khi Claude nộp từng tài liệu |
| S3 | `UNIWAY_WORK_ORDER_CHANG1_V1.md` | Work order cho Codex build lát cắt dọc: 3 ngành (tri-tue-nhan-tao, ke-toan, nong-nghiep-cong-nghe-cao) + 3–5 trường (ĐH Tây Nguyên đầu tiên) + luồng hoàn chỉnh quiz→ngành→trường; tiêu chí nghiệm thu từng bước | Sau khi C1–C3 được PO duyệt |
| S4 | `UNIWAY_QA_CHECKLIST_V1.md` | Bộ kiểm tra tự động + thủ công: ID sai, nguồn thiếu, dữ liệu quá hạn, thuật ngữ cấm xuất hiện trên UI, mobile | Song song S3 |

### B3. Quy trình phối hợp
```
Claude soạn C1 → Sol review (S2) → PO duyệt → C1 APPROVED
   ↓ (song song)                        ↓
Sol soạn S1 → Claude review → PO duyệt  Claude soạn C2, C3, C4 → Sol review → PO duyệt
                                         ↓
                              Chặng 0 FIDS chạy thật (dùng S1)
                                         ↓
                              PO xác nhận vấn đề → khoá spec
                                         ↓
                              Sol soạn S3, S4 → Claude review → PO duyệt → giao Codex
```
- Mọi bàn giao đi qua Xuyen (hai AI không nói chuyện trực tiếp). Xuyen chuyển tài liệu kèm câu: "Review theo mục A của TASK_SPLIT v1.0, liệt kê vi phạm nếu có."
- Bất đồng giữa hai AI: mỗi bên nêu lập luận ngắn (≤5 câu) + phương án, PO quyết. Không AI nào tự sửa tài liệu của bên kia.

---

## C. NGUYÊN TẮC CHUNG CHO CẢ HAI AI
1. Kiến trúc và nội dung dữ liệu do AI đồng hành soạn + PO duyệt; Codex/công cụ code-gen CHỈ nhận work order để build, không tự viết hợp đồng dữ liệu, không tự sáng tác nội dung ngành/trường/điểm chuẩn.
2. Viết cho hai độc giả: PO (no-code) đọc hiểu được, và AI khác đọc là làm đúng được. Tránh biệt ngữ không giải thích.
3. Mọi khẳng định số liệu trong tài liệu phải có nguồn theo A1.3 hoặc đánh dấu [cần nguồn].
4. Sản phẩm phục vụ học sinh 15–18: mọi ví dụ, wording trong tài liệu phải qua được phép thử "một học sinh lớp 11 ở Đắk Lắk đọc có hiểu và không bị doạ sợ không?"

---

## D. BÀN GIAO CHO SOL (Xuyen dán nguyên khối này vào ChatGPT)

```
Chào Sol. Bản review của bạn về hai spec UniWay đã được Product Owner (Xuyen) và
Claude (technical co-founder của dự án) chấp nhận gần như toàn bộ. Cảm ơn bạn —
đặc biệt điểm schema tuyển sinh và quyền riêng tư review.

Bạn được phân công 4 việc theo tài liệu UNIWAY_TASK_SPLIT_AND_CONVENTIONS v1.0
(đính kèm). Trước khi làm, đọc kỹ MỤC A — các quyết định đã khoá — và tuân thủ
tuyệt đối, đặc biệt bảng thuật ngữ A2 (dùng nguyên văn cách gọi chuẩn) và dẫn
chứng Trung Quốc phiên bản chuẩn ở A3.

VIỆC LÀM NGAY — S1: Soạn UNIWAY_FIDS_KIT_V1.md cho Chặng 0, gồm:
1. Kịch bản phỏng vấn học sinh 15–20 phút (nhóm Nghề riêng, nhóm Trường riêng).
2. Ba tình huống thử cho nhóm Nghề (ví dụ: em làm quiz giấy rồi tự giải thích kết
   quả bằng lời của mình) và ba tình huống chọn trường thật cho nhóm Trường —
   thiết kế để LỘ RA thông tin học sinh thật sự cần, từ ngữ các em không hiểu,
   và điểm các em hiểu sai.
3. Phiếu quan sát in được (một trang/em) cho học sinh PathFinders dùng.
4. Tiêu chí định lượng + định tính để PO kết luận "vấn đề được xác nhận" và
   khoá spec (ví dụ: tối thiểu N em, X% tự diễn đạt lại được kết quả quiz đúng ý).
Đối tượng thử: học sinh THPT số 1 Ngô Gia Tự, 15–18 tuổi, dùng điện thoại là chính,
có em là người đầu tiên trong nhà học đại học. Kit phải để học sinh PathFinders
tự vận hành được, không cần chuyên gia.

VIỆC TIẾP THEO — S2: Khi Xuyen chuyển cho bạn các tài liệu C1 (data contract),
C2, C3 (hai spec mới) do Claude soạn: review theo đúng mục A, trả về danh sách
vi phạm/mâu thuẫn nếu có, mỗi mục kèm vị trí + đề xuất sửa. Không viết lại tài
liệu của Claude — chỉ báo cáo review.

S3 (work order cho Codex, Chặng 1) và S4 (QA checklist) chỉ bắt đầu sau khi
Xuyen xác nhận C1–C3 đã APPROVED và Chặng 0 có kết quả.

Quy tắc chung: bạn không thay đổi các quyết định ở mục A; muốn đề xuất khác,
nêu lập luận ≤5 câu + phương án để Xuyen quyết. Mọi số liệu bạn đưa vào tài liệu
phải có nguồn kiểm chứng được. Viết tiếng Việt, cho hai độc giả: Xuyen (no-code)
và học sinh PathFinders.

Bắt đầu với S1. Trước khi soạn, xác nhận lại bằng 3–5 dòng: bạn hiểu phạm vi S1
thế nào và có câu hỏi gì cho Xuyen không.
```
