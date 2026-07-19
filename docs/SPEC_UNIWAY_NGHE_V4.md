# SPEC_UNIWAY_NGHE_V4

| | |
|---|---|
| **Tài liệu** | Spec kỹ thuật website UniWay Nghề (thay thế toàn bộ V3) |
| **Phiên bản** | V4 — rev 3 (xử lý review vòng 2: R2-04, B3) |
| **Ngày** | 2026-07-10 |
| **Người soạn** | Claude (technical co-founder) |
| **Người review** | Sol — vòng 1 hoàn tất; chờ vòng 2 (đối chiếu cùng DATA_CONTRACT rev 4) |
| **Trạng thái** | DRAFT |
| **Tuân thủ** | UNIWAY_TASK_SPLIT_AND_CONVENTIONS v1.2; UNIWAY_SHARED_DATA_CONTRACT_V1 rev 5 (gọi tắt: DATA_CONTRACT) |

**Changelog rev 2:** [N1] tên chuẩn đúng nguyên văn A2; [N2] áp tu chính A2 v1.1 (tên đầy đủ lần đầu/trang, CTA trung tính); [N3] "~8 phút" gắn nhãn "mục tiêu thiết kế — đo tại Chặng 0"; [N4] c_dm lưu mảng mã tổ hợp theo DATA_CONTRACT 7.4; [N5] archetypes.json tham chiếu file nội dung UNIWAY_ARCHETYPES_CONTENT_V1 do PO duyệt — Codex không tự hoàn thiện; [X1, X2] liên kết sang site Trường dùng fragment theo DATA_CONTRACT mục 7; [X3] chuỗi nhãn "Dữ liệu cần rà soát" thống nhất.

**Thay đổi chính so với V3:**
1. Quiz định vị lại: "Hồ sơ khuynh hướng tự khám phá, thiết kế dựa trên năm chiều của mô hình Big Five" — không gọi là trắc nghiệm Big Five/trắc nghiệm tâm lý.
2. "% phù hợp" → **"độ gần hồ sơ"** toàn hệ thống.
3. Tên hiển thị chỉ số FDE → **"Mức sẵn sàng với bài toán mở"** ("FDE" chỉ xuất hiện ở trang phương pháp).
4. **Bỏ hoàn toàn lọc/loại ngành theo học phí**; câu hỏi tài chính chỉ chuyển ngữ cảnh sang site Trường.
5. `major_catalog.json` nhận bản sao từ repo `uniway-data` + `check-catalog` chặn deploy khi lệch (theo DATA_CONTRACT mục 1).
6. `majors.json` dùng phiên bản P1-v1.1 (đã vá dẫn chứng + khối `sources[]` theo DATA_CONTRACT mục 3, 5).
7. Lộ trình mới: **Chặng 0 (FIDS) → Chặng 1 (lát cắt dọc 3 ngành) → Chặng 2 (lõi) → Chặng 3 (30 ngành)** — không code đại trà trước khi kiểm chứng.

---

## 1. Tổng quan

**Tên sản phẩm:** UniWay Nghề.
**Đối tượng:** Học sinh THPT 15–18 tuổi (ưu tiên THPT số 1 Ngô Gia Tự, Đắk Lắk), dùng mobile là chính.
**Bài toán:** Học sinh chọn ngành theo phong trào, không hiểu bản thân, không biết AI tác động thế nào đến ngành định chọn.

**Sản phẩm gồm 4 khối:**
1. **Hồ sơ khuynh hướng tự khám phá** — 27 câu, thiết kế dựa trên 5 chiều của mô hình Big Five + Mức sẵn sàng với bài toán mở + bối cảnh cá nhân.
2. **Trang kết quả:** kiểu-hình (archetype) + biểu đồ 5 chiều + danh sách ngành có "độ gần hồ sơ" cao.
3. **Thư viện ngành** (Chặng 1: 3 ngành; Chặng 3: 30 ngành): tác động AI theo đầu việc, sức sống ngành, phiên bản thực chiến, đường chuyển hướng.
4. **UniWay Advisor** — link ra custom GPT (không nhúng ở giai đoạn này).

**KHÔNG bao gồm:** tài khoản người dùng, lưu kết quả server-side, chatbot nhúng, lọc ngành theo học phí.

## 2. Stack

| Thành phần | Công nghệ |
|---|---|
| Framework / Styling / Routing | React + Vite / Tailwind CSS / React Router |
| Biểu đồ | Recharts (RadarChart) |
| Dữ liệu | JSON tĩnh trong repo — KHÔNG database |
| Kết quả quiz | localStorage phía client — zero dữ liệu cá nhân lên server |
| Hosting | Cloudflare Pages, auto-deploy từ GitHub |

## 3. Cấu trúc thư mục

```
uniway-nghe/
├── public/images/
├── scripts/check-catalog.mjs        # DATA_CONTRACT mục 1.4 — gắn vào "prebuild"
├── src/
│   ├── components/
│   │   ├── Header.jsx / Footer.jsx
│   │   ├── LikertScale.jsx          # 5 nút tròn, auto-next 250ms, có Back
│   │   ├── SituationCard.jsx        # câu tình huống (single_choice)
│   │   ├── ProgressBar.jsx          # 3 đoạn màu A/B/C
│   │   ├── RadarProfile.jsx
│   │   ├── ArchetypeCard.jsx
│   │   ├── MajorCard.jsx            # tên + badge sức sống + độ gần hồ sơ + 1 dòng AI
│   │   ├── TaskImpactBar.jsx
│   │   └── VitalityBadge.jsx        # 🟢🔵🟡🟠 theo bảng thuật ngữ A2
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Quiz.jsx
│   │   ├── Results.jsx
│   │   ├── Majors.jsx / MajorDetail.jsx
│   │   └── About.jsx                # phương pháp, nguồn, disclaimer — nơi DUY NHẤT được giải thích chữ "FDE"
│   ├── data/
│   │   ├── major_catalog.json       # BẢN SAO từ uniway-data — không sửa tay
│   │   ├── questions.json           # 27 câu (mục 5)
│   │   ├── dimensions.json          # 5 chiều + chỉ số bài toán mở
│   │   ├── archetypes.json          # 8 kiểu-hình
│   │   └── majors.json              # P1-v1.1
│   ├── utils/
│   │   ├── scoring.js
│   │   ├── archetype.js
│   │   └── matching.js              # trả về "độ gần hồ sơ"
│   └── config.js                    # CANONICAL_URL catalog, domain site Trường
```

## 4. Định vị và ngôn ngữ sản phẩm (BẮT BUỘC — kiểm bằng chuỗi cấm ở DATA_CONTRACT mục 6)

1. Quiz được giới thiệu bằng tên chuẩn NGUYÊN VĂN ở lần nhắc đầu tiên trên mỗi trang: **"Hồ sơ khuynh hướng tự khám phá, thiết kế dựa trên năm chiều của mô hình Big Five."** Các lần nhắc sau trong cùng trang được rút gọn ("hồ sơ tự khám phá"); nút/CTA dùng động từ trung tính ("Bắt đầu") — theo tu chính A2 v1.1. Cấm: "trắc nghiệm Big Five", "bài đo Big Five", "trắc nghiệm tâm lý".
2. Mức khớp ngành hiển thị là **"độ gần hồ sơ"** (thang 0–100, không dấu %). Tooltip cố định cạnh mọi con số: *"Độ gần giữa hồ sơ tự khám phá của bạn và hồ sơ tham chiếu của ngành — điểm khởi đầu để tìm hiểu, không phải phán quyết về con người bạn."*
3. Chỉ số thực chiến hiển thị: **"Mức sẵn sàng với bài toán mở"** — 3 mức: *Đang khởi động / Sẵn sàng thử / Máu thực chiến*, kèm thông điệp "kỹ năng luyện được, không phải bẩm sinh". Chữ "FDE"/"forward deployed" chỉ ở trang About.
4. Không chiều tính cách nào bị mô tả như điểm yếu; chiều Vững vàng (S) hiển thị riêng, không tham gia archetype.
5. Badge sức sống dùng nguyên văn A2: 🟢 Đang mở rộng / 🔵 Ổn định / 🟡 Đang tái cấu trúc / 🟠 Đang thu hẹp. Badge 🟡/🟠 luôn hiển thị kèm "nhánh sống khoẻ" + "đường chuyển hướng".

## 5. Hồ sơ khuynh hướng tự khám phá — 27 câu, 3 phần (mục tiêu thiết kế ~8 phút — đo bằng bài thử bấm giờ bản giấy trong FIDS Kit tại Chặng 0 [đã yêu cầu Sol/S1]; nếu Chặng 0 không đo được thì đo tuần đầu Chặng 1; con số hiển thị cho người dùng lấy từ số đo)

### 5.1 Phần A — 20 câu Likert 1–5 (4 câu/chiều, 1 câu đảo/chiều, xáo trộn khi hiển thị)

Thang: 1 "Không giống mình" → 5 "Rất giống mình". Format JSON từng câu giữ như V3 (`id, section, type:"likert", title, dimension, reverse, scale`).

**Khám phá (O):**
- o1. "Mình thích tìm hiểu những chủ đề lạ mà bạn bè ít ai quan tâm."
- o2. "Mình hay tưởng tượng ra những thứ chưa tồn tại — sản phẩm, câu chuyện, cách làm mới."
- o3. "Khi nghe một ý tưởng khác thường, phản ứng đầu tiên của mình là tò mò chứ không phải nghi ngờ."
- o4. *(reverse)* "Mình thấy thoải mái nhất khi mọi thứ quen thuộc, không thích thay đổi cách làm."

**Kỷ luật (C):**
- c1. "Khi đã đặt mục tiêu, mình theo đến cùng dù mất nhiều thời gian."
- c2. "Mình thường lên kế hoạch trước khi bắt tay vào việc."
- c3. "Góc học tập / tài liệu của mình được sắp xếp có trật tự riêng."
- c4. *(reverse)* "Mình hay để bài tập/công việc dồn đến sát hạn mới làm."

**Kết nối (E):**
- e1. "Ở chỗ đông người, mình thấy có năng lượng hơn là mệt."
- e2. "Mình thường là người chủ động bắt chuyện, đề xuất ý kiến trong nhóm."
- e3. "Mình thích thuyết trình hoặc kể chuyện trước lớp hơn là nộp bài viết."
- e4. *(reverse)* "Sau một ngày hoạt động nhóm, mình cần thời gian một mình để 'sạc pin'."

**Đồng hành (A):**
- a1. "Mình dễ nhận ra khi ai đó buồn hay gặp khó khăn, và muốn giúp."
- a2. "Trong tranh luận, mình cố hiểu góc nhìn của đối phương trước khi phản bác."
- a3. "Mình thấy vui khi cả nhóm cùng thắng hơn là một mình nổi bật."
- a4. *(reverse)* "Mình ưu tiên việc của mình xong trước, việc người khác tính sau."

**Vững vàng (S):**
- s1. "Trước kỳ thi hoặc sự kiện lớn, mình vẫn giữ được bình tĩnh."
- s2. "Khi thất bại, mình buồn một lúc rồi nhanh chóng nghĩ cách làm lại."
- s3. "Bị chê hoặc góp ý thẳng, mình tiếp nhận được mà không mất tinh thần lâu."
- s4. *(reverse)* "Mình hay lo lắng về những việc chưa xảy ra."

### 5.2 Phần B — Mức sẵn sàng với bài toán mở (4 câu tình huống, single_choice, 0–3 điểm/câu)

f1. "Thầy cô giao một đề tài cả lớp chưa ai từng làm, không có hướng dẫn mẫu. Cảm giác đầu tiên của bạn?"
a) Hơi hoang mang, mong có ai chỉ cách làm (0) · b) Lo lo, nhưng sẽ tìm tài liệu mò dần (1) · c) Thấy tò mò, muốn thử xem sao (2) · d) Thích! Đề bài mở mới đáng làm (3)

f2. "Nhóm bạn làm sản phẩm cho một 'khách hàng thật' (quán ăn cần fanpage, CLB cần công cụ điểm danh...). Bạn muốn nhận phần nào?"
a) Phần có mẫu sẵn, làm theo là được (0) · b) Phần kỹ thuật rõ ràng, có đúng có sai (1) · c) Phần đi nói chuyện với khách để hiểu họ cần gì (2) · d) Phần khó nhất chưa ai biết giải (3)

f3. "Giữa chừng dự án, phát hiện cách làm ban đầu sai hướng. Bạn sẽ?"
a) Cứ làm tiếp cho xong, sửa sau (0) · b) Hỏi thầy cô/người lớn xem nên làm gì (1) · c) Dừng lại, phân tích sai ở đâu rồi đổi hướng (3) · d) Đề xuất cả nhóm họp lại, chia nhau tìm phương án mới (2)

f4. "Bạn học được nhiều nhất khi nào?"
a) Khi có bài giảng rõ ràng, đầy đủ (0) · b) Khi làm bài tập có đáp án đối chiếu (1) · c) Khi tự làm một thứ và nó hỏng, phải tự sửa (3) · d) Khi giải thích lại cho người khác hiểu (2)

Điểm = tổng/12 → *Đang khởi động* (0–4) / *Sẵn sàng thử* (5–8) / *Máu thực chiến* (9–12). Mức thấp kèm gợi ý luyện tập cụ thể.

### 5.3 Phần C — Bối cảnh cá nhân (3 câu, không tính điểm)

- c_hp: Khả năng tài chính gia đình cho học phí/năm: <20tr / 20–50tr / >50tr / Chưa rõ. Chỉ dùng để: (a) hiển thị 1 dòng nhắc trung tính ở trang kết quả, (b) đính enum `hp` vào **URL fragment** khi bấm sang site Trường theo DATA_CONTRACT mục 7 (CẤM đặt trong query string). **CẤM dùng để lọc/loại/hạ hạng bất kỳ ngành nào.**
- c_kv: Mong muốn học ở: Gần nhà (Tây Nguyên–miền Trung) / TP lớn / Đâu cũng được — đính enum `kv` vào fragment tương tự.
- c_dm: Khối thi dự kiến mạnh nhất — **lưu MẢNG mã tổ hợp** theo bảng ánh xạ DATA_CONTRACT 7.4 (VD "A00-A01" → `["A00","A01"]`; "Khác" → `[]`); dùng để ưu tiên sắp xếp (không loại) ngành có phép giao với `to_hop_mon` khác rỗng.

### 5.4 Scoring (`scoring.js`)

1. Câu reverse: điểm = 6 − giá trị. 2. Điểm chiều = trung bình 4 câu, chuẩn hoá 0–100: `(mean − 1)/4 × 100`. 3. Điểm bài toán mở = tổng 4 câu (0–12). 4. Lưu `localStorage` key `uniway_result_v4` kèm timestamp; thoát giữa chừng lưu tạm, quay lại làm tiếp.

### 5.5 Archetype (`archetype.js`) — quy tắc như bảng dưới; NỘI DUNG ĐẦY ĐỦ của 8 kiểu-hình (mô tả dài, thế mạnh thời AI, nhóm ngành gợi ý) lấy NGUYÊN TRẠNG từ file **UNIWAY_ARCHETYPES_CONTENT_V1** (trạng thái bắt buộc: APPROVED — PO duyệt 2026-07-10; Codex kiểm tra dòng Trạng thái trước khi dùng) — Codex chuyển file này thành `archetypes.json`, KHÔNG tự viết hay hoàn thiện phần nào

Top-2 chiều trong {O,C,E,A}: O+C Người Kiến Trúc · O+E Người Truyền Lửa · O+A Người Thấu Cảm Sáng Tạo · C+E Người Dẫn Dắt · C+A Người Gác Đền · E+A Người Kết Nối · O trội đơn Người Khám Phá · C trội đơn Người Thực Thi Vàng. Trội đơn: chiều nhất vượt chiều nhì ≥20 điểm và là O hoặc C. Hoà: hiển thị kiểu-hình lai (bình thường hoá). Chiều S không tham gia.

## 6. Dữ liệu ngành và ghép ngành

### 6.1 `majors.json` P1-v1.1

- Schema như P1-v1.0 CỘNG khối kiểm chứng DATA_CONTRACT mục 3 ở cấp record (`sources[]`, `updated_at`, `reviewed_by`, `review_status`); 4 record đã vá dẫn chứng theo DATA_CONTRACT Phụ lục A.
- Render chỉ lấy record `review_status = "approved"`. Record quá 8 tháng theo `updated_at` → nhãn "Dữ liệu cần rà soát".
- Mọi `id` phải tồn tại trong `major_catalog.json` (trừ `nganh-khac` — không dùng ở site này).

### 6.2 `matching.js` — "độ gần hồ sơ"

- Độ gần = 100 − trung bình trọng số |chênh lệch| giữa hồ sơ học sinh và `bigFiveProfile` ngành (2 chiều trội của archetype ×1.5). Hiển thị số 0–100 KHÔNG kèm dấu %.
- Sắp xếp: ưu tiên ngành có `to_hop_mon` khớp c_dm lên trước trong nhóm cùng độ gần (±3 điểm); **không loại ngành nào vì tài chính/khu vực**.
- Kết quả: top 6 MajorCard.

## 7. Cấu trúc trang

### 7.1 Home `/`
Hero "Hiểu mình trước — chọn ngành sau"; đoạn giới thiệu chứa tên chuẩn nguyên văn (lần đầu của trang) + dòng thời lượng lấy từ số đo Chặng 0; nút CTA trung tính: **"Bắt đầu"**. Ba khối giá trị. Footer: PathFinders + link UniWay Trường.

### 7.2 Quiz `/quiz`
1 câu/màn hình; Likert 5 nút tròn to; auto-next 250ms; Back; ProgressBar 3 đoạn; không cho bỏ trống Phần A/B; Phần C có "Chưa rõ".

### 7.3 Results `/results` (thứ tự hiển thị bắt buộc)
1. ArchetypeCard + dòng cố định: *"Không có kiểu-hình tốt hay xấu — chỉ có môi trường hợp hay chưa hợp."*
2. Radar 5 chiều, mô tả từng chiều theo thế mạnh.
3. "Mức sẵn sàng với bài toán mở" (thanh 3 mức) + thông điệp hệ-số-nhân-luyện-được + gợi ý luyện nếu thấp.
4. Top 6 ngành (độ gần hồ sơ + tooltip mục 4.2 + badge sức sống). Mỗi card có nút "Trường nào đào tạo?" → `https://<domain-truong>/schools?major=<id>#hp=<enum>&kv=<enum>` theo DATA_CONTRACT mục 7 (hp/kv trong FRAGMENT, không query).
5. Nếu c_hp ≠ "Chưa rõ": 1 dòng nhắc trung tính về bộ lọc học phí bên site Trường.
6. Nút "Hỏi sâu hơn với UniWay Advisor" (link GPT) + tạo ảnh chia sẻ client-side (không gửi server).
7. Disclaimer tại trang này: công cụ tham khảo; khuyến khích trao đổi thầy cô/cha mẹ.

### 7.4 Majors `/majors`, `/majors/:id`
Danh sách: search không dấu + lọc nhóm ngành / sức sống / mức AI-impact / khối thi (KHÔNG có lọc học phí). Chi tiết: mô tả → bảng đầu việc (TaskImpactBar) → "Phần con người" → khung "Phiên bản thực chiến của ngành này" → sức sống + nguồn (render từ `sources[]`) → đường chuyển hướng → nút "Trường nào đào tạo?" → `updated_at`.

### 7.5 About `/about`
Đội PathFinders; giải thích phương pháp: mô hình Big Five là gì (1 đoạn phổ thông, dẫn nguồn), vì sao gọi là "hồ sơ tự khám phá" chứ không phải trắc nghiệm chuẩn hoá; đây là nơi duy nhất giải thích "Mức sẵn sàng với bài toán mở" lấy cảm hứng từ vai trò forward-deployed; dẫn chứng Trung Quốc NGUYÊN VĂN DATA_CONTRACT 5.1; nguồn WEF; chu kỳ cập nhật 6 tháng; tiêu chí dữ liệu (chỉ hiện bản ghi approved); kênh góp ý.

## 8. Quy tắc đạo đức hiển thị (toàn site)
1. Không nhãn tiêu cực cho bất kỳ chiều/kiểu-hình/mức nào.
2. "Độ gần hồ sơ" luôn kèm tooltip chuẩn.
3. Badge 🟡/🟠 luôn kèm lối ra.
4. Zero dữ liệu cá nhân lên server; kết quả chỉ trong máy học sinh.
5. Disclaimer ở Results VÀ About.

## 9. SEO & hiệu năng
Title riêng từng trang ngành ("Ngành X thời AI — UniWay"); mobile-first; ảnh <200KB, lazy loading; Lighthouse mobile Performance ≥ 90.

## 10. Liên kết site Trường
Theo DATA_CONTRACT mục 1: catalog bản sao + `check-catalog` trong `prebuild`. Link ra: mục 7.3.4. Nhận link vào: `/majors/:id` từ site Trường. Domain đối tác trong `src/config.js`.

## 11. Lộ trình (điều chỉnh theo review Sol — không code đại trà trước kiểm chứng)

**Chặng 0 — FIDS (dùng UNIWAY_FIDS_KIT của Sol):** học sinh thử quiz bản giấy + tự diễn đạt lại kết quả; ghi từ ngữ không hiểu/hiểu sai; PO xác nhận vấn đề → khoá spec. KHÔNG code trong chặng này (được phép dựng mock giấy/Figma).

**Chặng 1 — Lát cắt dọc:** chỉ 3 ngành approved (`tri-tue-nhan-tao`, `ke-toan`, `nong-nghiep-cong-nghe-cao`); luồng hoàn chỉnh quiz → kết quả → chi tiết ngành → bấm sang site Trường; chạy tốt trên điện thoại thật của học sinh. Tiêu chí nghiệm thu chi tiết theo work order S3 của Sol.

**Chặng 2 — Lõi:** đầy đủ trang Majors/MajorDetail/About; kiểm thử liên kết 2 chiều bằng major_id; tích hợp QA checklist S4 (chuỗi cấm, ID, hạn dữ liệu).

**Chặng 3 — Dữ liệu đầy đủ:** nạp 30 ngành P1-v1.1 (chỉ record approved); rà soát định kỳ 6 tháng (lần tới 01/2027).

## 12. Prompt khởi động cho Codex (chỉ dùng SAU khi Chặng 0 xong và spec APPROVED)

```
Đọc SPEC_UNIWAY_NGHE_V4.md, UNIWAY_SHARED_DATA_CONTRACT_V1.md và
UNIWAY_ARCHETYPES_CONTENT_V1.md, build Chặng 1 (lát cắt dọc) theo đúng các tài liệu.
Thứ tự: (1) init React+Vite+Tailwind,
(2) cấu trúc thư mục mục 3 + scripts/check-catalog.mjs gắn vào prebuild,
(3) tạo questions.json/dimensions.json ĐÚNG nội dung trong spec và archetypes.json
chuyển NGUYÊN TRẠNG từ UNIWAY_ARCHETYPES_CONTENT_V1.md — không tự sáng tác;
majors.json chỉ nạp 3 ngành Chặng 1 do con người cung cấp,
(4) build scoring/archetype/matching theo mục 5–6, (5) build các trang mục 7,
mobile-first. TUYỆT ĐỐI tuân thủ mục 4 (ngôn ngữ sản phẩm) và danh sách chuỗi
cấm trong DATA_CONTRACT mục 6. Không tự bịa nội dung ngành hay dữ liệu nào.
```

---

*Hết spec V4. Chờ: Sol cross-review (S2) → PO duyệt → APPROVED → đủ điều kiện cho Chặng 0–1.*
