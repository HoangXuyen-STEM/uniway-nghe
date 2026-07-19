# SPEC_UNIWAY_TRUONG_V3

| | |
|---|---|
| **Tài liệu** | Spec kỹ thuật website UniWay Trường (thay thế toàn bộ V2) |
| **Phiên bản** | V3 — rev 3 (xử lý review vòng 2: R2-06, B4) |
| **Ngày** | 2026-07-10 |
| **Người soạn** | Claude (technical co-founder) |
| **Người review** | Sol — vòng 1 hoàn tất; chờ vòng 2 (đối chiếu cùng DATA_CONTRACT rev 4) |
| **Trạng thái** | DRAFT |
| **Tuân thủ** | UNIWAY_TASK_SPLIT_AND_CONVENTIONS v1.2; UNIWAY_SHARED_DATA_CONTRACT_V1 rev 5 (gọi tắt: DATA_CONTRACT) |

**Changelog rev 2:** [T1 — PO chọn phương án hai tầng] record `nganh_hoc` mang metadata nhẹ theo DATA_CONTRACT 3.2b; [T2] xử lý `scale: khac` + định nghĩa thang 40 theo DATA_CONTRACT 2.3.6; [T3] ước tính thời gian nhập gắn nhãn "đo tại Chặng 1"; [T4] prompt Codex viết tường minh: 2 trường DEMO hư cấu do Codex tạo khung, 3–5 trường THẬT do con người nhập; [T5 — PO chốt] SLA duyệt 48 giờ theo DATA_CONTRACT 4.4; [T6] `nhom_nganh` tra từ catalog qua `major_id`; [X1, X2] nhận `hp`/`kv` qua URL fragment theo DATA_CONTRACT mục 7; [X3] chuỗi nhãn "Dữ liệu cần rà soát" thống nhất.

**Thay đổi chính so với V2:**
1. `diem_chuan` (một số/năm) bị XOÁ — thay bằng mảng `tuyen_sinh` theo DATA_CONTRACT mục 2 (mỗi bản ghi: năm, phương thức, tổ hợp, thang, chương trình + khối kiểm chứng đầy đủ).
2. Công cụ "Vừa sức" chỉ so sánh khi trùng `method` + `subject_group` + `scale`; **phân nhóm chỉ áp dụng thang 30**; ba nhóm đổi tên: "Tham khảo an toàn / Cân nhắc phù hợp / Có thể thử sức" + khái niệm "khoảng tham chiếu".
3. Tính năng đánh giá đổi thành **"Chia sẻ đã được PathFinders kiểm duyệt"**, form tối giản theo DATA_CONTRACT mục 4 (bút danh, không email, ip_hash 30 ngày, Worker dọn định kỳ) và **lùi về Chặng 4** của lộ trình.
4. `major_catalog.json` là bản sao từ repo `uniway-data` + `check-catalog` chặn deploy khi lệch.
5. Trang admin theo hợp đồng truy cập DATA_CONTRACT 4.5.
6. Lộ trình đồng bộ với site Nghề: Chặng 0 (FIDS) → 1 (lát cắt dọc) → 2 (lõi) → 3 (dữ liệu) → 4 (chia sẻ cộng đồng).

---

## 1. Tổng quan

**Tên sản phẩm:** UniWay Trường.
**Đối tượng:** Học sinh THPT (ưu tiên THPT số 1 Ngô Gia Tự) và phụ huynh; mobile là chính.
**Bài toán:** Sau khi biết ngành phù hợp (từ site Nghề), học sinh cần biết: trường nào đào tạo, mức điểm tham chiếu so với sức mình, học phí và điều kiện sống, trải nghiệm người đi trước.

**Sản phẩm gồm:**
1. Danh mục trường (Chặng 1: 3–5 trường, ĐH Tây Nguyên đầu tiên; Chặng 3: 15 trường) — tìm kiếm + bộ lọc.
2. Trang chi tiết trường: tab Tuyển sinh (+ tab Chia sẻ từ Chặng 4).
3. Công cụ "Vừa sức": nhập điểm → khoảng tham chiếu theo DATA_CONTRACT 2.3.
4. (Chặng 4) Chia sẻ đã được PathFinders kiểm duyệt + trang admin duyệt.

**KHÔNG bao gồm:** tài khoản người dùng, chatbot nhúng, dự đoán điểm chuẩn bằng AI, quy đổi giữa các thang điểm.

## 2. Stack

| Thành phần | Công nghệ |
|---|---|
| Framework / Styling / Routing | React + Vite / Tailwind / React Router |
| Dữ liệu trường | `schools.json` tĩnh trong repo |
| Dữ liệu chia sẻ (Chặng 4) | Cloudflare D1 |
| API (Chặng 4) | Cloudflare Pages Functions |
| Dọn dữ liệu định kỳ (Chặng 4) | Cloudflare Worker riêng + Cron Trigger `0 2 * * *` (DATA_CONTRACT 4.3) |
| Hosting | Cloudflare Pages, auto-deploy từ GitHub |

## 3. Cấu trúc thư mục

```
uniway-truong/
├── public/images/
├── scripts/check-catalog.mjs        # DATA_CONTRACT 1.4 — gắn vào "prebuild"
├── src/
│   ├── components/
│   │   ├── Header.jsx / Footer.jsx
│   │   ├── SchoolCard.jsx
│   │   ├── SearchBar.jsx / FilterPanel.jsx
│   │   ├── AdmissionTable.jsx       # bảng tuyen_sinh: năm + phương thức + tổ hợp + thang rõ ràng
│   │   ├── ScoreMatchForm.jsx
│   │   ├── MatchResultGroup.jsx     # 3 nhóm (chỉ thang 30) / bảng chênh lệch (thang khác)
│   │   ├── StarRating.jsx / ShareForm.jsx / PolicyNotice.jsx   # Chặng 4
│   │   └── VerifiedBadge.jsx        # nhãn "Chia sẻ đã được PathFinders kiểm duyệt"
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Schools.jsx              # đọc query ?major= + fragment #hp=&kv= (DATA_CONTRACT mục 7)
│   │   ├── SchoolDetail.jsx
│   │   ├── ScoreMatch.jsx
│   │   ├── SubmitShare.jsx          # Chặng 4
│   │   ├── Admin.jsx                # Chặng 4, ẩn menu + noindex
│   │   └── About.jsx                # phương pháp, tiêu chí kiểm duyệt, chính sách dữ liệu
│   ├── data/
│   │   ├── major_catalog.json       # BẢN SAO từ uniway-data — không sửa tay
│   │   ├── schools.json
│   │   └── fixtures/
│   │       └── schools.demo.json    # 2 trường HƯ CẤU dev/test — chỉ nạp khi import.meta.env.DEV, CẤM vào bundle production
│   ├── utils/
│   │   ├── filters.js               # search không dấu, lọc AND
│   │   └── scoreMatch.js            # thi hành DATA_CONTRACT 2.3
│   └── config.js                    # CANONICAL_URL catalog, domain site Nghề
├── functions/api/                   # Chặng 4
│   ├── reviews.js                   # GET + POST
│   └── admin/reviews.js             # PUT — DATA_CONTRACT 4.5
├── workers/cleanup/                 # Chặng 4 — Worker cron dọn ip_hash/tu_choi
└── wrangler.toml
```

## 4. Dữ liệu

### 4.1 `schools.json` — schema mỗi trường

```json
{
  "id": "dai-hoc-tay-nguyen",
  "ten_truong": "Đại học Tây Nguyên",
  "ten_viet_tat": "ĐHTN",
  "loai_truong": "cong_lap",
  "khu_vuc": "mien_trung",
  "tinh_thanh": "Đắk Lắk",
  "dia_chi": "567 Lê Duẩn, Buôn Ma Thuột",
  "website": "https://...",
  "logo": "/images/dai-hoc-tay-nguyen.png",
  "mo_ta": "2–3 câu",
  "khoang_cach_tu_daklak": "gan",
  "ky_tuc_xa": true,
  "hoc_bong_noi_bat": "1–2 dòng nếu có",
  "sources": [{ "title": "...", "url": "https://...", "accessed_at": "YYYY-MM-DD" }],
  "updated_at": "YYYY-MM-DD",
  "reviewed_by": "...",
  "review_status": "approved",
  "nganh_hoc": [
    {
      "major_id": "nong-nghiep-cong-nghe-cao",
      "ten_nganh_theo_truong": "Nông học (định hướng CNC)",
      "ma_nganh": "7620109",
      "hoc_phi_nam": 14000000,
      "updated_at": "YYYY-MM-DD",
      "review_status": "approved",
      "tuyen_sinh": [ /* mảng bản ghi theo DATA_CONTRACT mục 2 — mỗi bản ghi có khối kiểm chứng ĐẦY ĐỦ riêng */ ]
    }
  ]
}
```

**Quy tắc:**
- **Ba tầng kiểm chứng theo DATA_CONTRACT 3.2b:** khối ĐẦY ĐỦ ở cấp trường và cấp từng bản ghi `tuyen_sinh`; record `nganh_hoc` mang metadata NHẸ (`updated_at`, `review_status`). Render/tính toán chỉ dùng phần tử `approved` ở cả ba tầng.
- `nhom_nganh` KHÔNG lưu trong `nganh_hoc` — được tra từ `major_catalog.json` qua `major_id` (bộ lọc nhóm ngành ở mục 6.2 hoạt động trên kết quả tra này). [T6]
- Enum (V3 tự đủ): `loai_truong`: `cong_lap | dan_lap | quoc_te`; `khu_vuc`: `mien_bac | mien_trung | mien_nam`; `khoang_cach_tu_daklak`: `gan | trung_binh | xa`.
- `major_id` bắt buộc tồn tại trong `major_catalog.json`; `nganh-khac` KHÔNG dùng trong `schools.json` (chỉ dành cho form chia sẻ). Ngành trường có nhưng chưa có trong catalog → thêm vào catalog trước (quy trình DATA_CONTRACT 1.2), không nhập "tạm".
- `ten_nganh_theo_truong`: tên trường tự đặt (có thể khác tên chuẩn) — hiển thị tên này, link bằng `major_id`.
- Học phí hiển thị khoảng min–max các ngành; ô thiếu dữ liệu hiện "—", cấm hiện 0.
- **Fixture demo [R2-06]:** dữ liệu demo đặt trong `src/data/fixtures/schools.demo.json` — 2 trường hư cấu hoàn toàn ("Đại học Demo A/B"); bản ghi trong fixture ĐƯỢC PHÉP mang `review_status: "approved"` để render được trong dev/test vì không phải khẳng định về thế giới thật. Fixture chỉ nạp khi `import.meta.env.DEV === true`; build production không chứa fixture (QA S4 kiểm). `schools.json` production khởi đầu là mảng rỗng.

### 4.2 Dữ liệu chia sẻ
Theo DATA_CONTRACT mục 4 nguyên trạng (schema bảng `reviews`, ip_hash, thời hạn lưu, Worker cron, rate limit, honeypot). Spec này không định nghĩa lại để tránh lệch hai tài liệu.

## 5. Công cụ "Vừa sức" `/score-match` — thi hành DATA_CONTRACT 2.3

### 5.1 Input (ScoreMatchForm)
- Phương thức (enum `method`) → hiện trường nhập tương ứng: thi THPT (tổ hợp + điểm thang 30, lẻ 0.25; nếu ngành đích có bản ghi thang 40 thì hiện thêm lựa chọn "tổ hợp có môn nhân hệ số" kèm `scale_note`) / ĐGNL (chọn thang 1200 hoặc 150 + điểm) / học bạ (tổ hợp + điểm thang 30) / kết hợp (chỉ tra cứu, không so). **KHÔNG có đường nhập cho thang `khac`** — bản ghi thang `khac` chỉ hiển thị kèm `scale_note` để học sinh tự đối chiếu (DATA_CONTRACT 2.3.6). [T2]
- (Tuỳ chọn) `major_id` quan tâm — pre-fill từ query `?major=`; bộ lọc học phí/khu vực — pre-set từ **fragment** `#hp=&kv=` theo bảng ánh xạ DATA_CONTRACT 7.3 (đọc `location.hash` client-side, CẤM gửi lên API/analytics). [X1, X2]

### 5.2 Logic (`scoreMatch.js`)
1. Lọc bản ghi `tuyen_sinh` approved, trùng CẢ BA `method` + `subject_group` + `scale`, năm gần nhất có dữ liệu.
2. **Thang 30:** phân 3 nhóm nguyên văn "Tham khảo an toàn" (điểm ≥ score + 1.5) / "Cân nhắc phù hợp" (score − 0.5 ≤ điểm < score + 1.5) / "Có thể thử sức" (score − 2.5 ≤ điểm < score − 0.5). Dưới score − 2.5: không xếp nhóm, chỉ gợi ý các phương thức khác trường có (liệt kê, không so).
3. **Thang 40/1200/150:** KHÔNG phân nhóm — bảng gồm điểm của em, điểm bản ghi, chênh lệch cùng thang + câu "Bạn tự đối chiếu — hệ thống chưa phân nhóm cho thang điểm này." **Thang `khac`:** không so, không tính chênh lệch — chỉ hiển thị bản ghi + `scale_note`. [T2]
4. Không trùng đủ ba yếu tố → "Không đủ dữ liệu để so sánh theo phương thức/tổ hợp của bạn" + liệt kê phương thức khác.
5. Cấm mọi quy đổi giữa thang. Tính toàn bộ client-side — **điểm của học sinh không rời khỏi máy**.
6. Nhiều bản ghi trùng method + subject_group + scale nhưng khác `program`: hiển thị từng dòng riêng theo tên chương trình, không gộp, không tự chọn (DATA_CONTRACT 2.3.7).

### 5.3 Hiển thị bắt buộc
- Đầu kết quả: *"Đây là **khoảng tham chiếu** dựa trên dữ liệu năm {year} — điểm chuẩn thay đổi từng năm, kết quả không phải dự đoán."*
- Mỗi dòng ghi rõ: năm + phương thức + tổ hợp + thang.
- Nhóm "Có thể thử sức" kèm: *"Đừng bỏ nếu thật sự thích — hãy có thêm phương án 'Tham khảo an toàn' làm lưới đỡ."*

## 6. Cấu trúc trang

### 6.1 Home `/`
Hero "Điểm này nên tham khảo trường nào?" + 2 nút: Vừa sức / Danh mục trường. Thống kê thật (đếm từ dữ liệu approved). Banner chéo: "Chưa biết chọn ngành gì? → UniWay Nghề". Footer PathFinders.

### 6.2 Schools `/schools`
Search không dấu (tên trường + viết tắt + `ten_nganh_theo_truong`); lọc AND: khu vực / loại trường / nhóm ngành (tra `nhom_nganh` từ catalog qua `major_id` [T6]) / học phí / "Gần Đắk Lắk" / "Có KTX". Đọc query `?major=<id>`: lọc trường có ngành đó, banner "Các trường đào tạo ngành {tên chuẩn}" + nút quay lại trang ngành site Nghề. Đọc **fragment** `#hp=&kv=` theo DATA_CONTRACT 7.3: pre-set bộ lọc học phí / bật lọc "Gần Đắk Lắk" / chip gợi ý — người dùng đổi được; giá trị lạ bỏ qua trong im lặng; CẤM gửi giá trị fragment lên API/analytics. [X1, X2]

### 6.3 SchoolDetail `/schools/:id`
Header trường (logo, loại, địa chỉ, website, KTX, học bổng, `updated_at`).
**Tab Tuyển sinh:** AdmissionTable theo NGÀNH — mỗi ngành liệt kê các bản ghi `tuyen_sinh` (năm, phương thức, tổ hợp, thang, điểm, chương trình); lọc theo nhóm ngành; mỗi ngành có nút "Ngành này hợp với bạn không?" → `https://<domain-nghe>/majors/<major_id>`; nguồn từng bản ghi render từ `sources[]` (chú thích gọn).
**Tab Chia sẻ (Chặng 4):** điểm trung bình 4 tiêu chí (chỉ từ bài `da_duyet`), danh sách bài (bút danh, ngành, năm, thời gian), nút "Viết chia sẻ". Chưa có bài → "Chưa có chia sẻ". Trước Chặng 4: tab ẩn hoàn toàn.

### 6.4 SubmitShare `/submit-share` (Chặng 4)
Form theo DATA_CONTRACT 4.1: chọn trường (pre-select), `major_id` từ catalog (có mục "Ngành khác (ngoài danh mục)"), bút danh ≤30 ký tự, năm nhập học, 4 tiêu chí sao, nội dung ≥50 ký tự (đếm ký tự), honeypot ẩn. Ngay trên nút gửi: PolicyNotice 4 ý (thu gì / để làm gì / giữ bao lâu / gỡ bài qua đâu). Thành công: "Cảm ơn! Chia sẻ sẽ được PathFinders duyệt trong 48 giờ." (SLA 48h — PO chốt, kèm yêu cầu vận hành theo DATA_CONTRACT 4.4: trực duyệt tối thiểu 1 lần/ngày.)

### 6.5 Admin `/admin` (Chặng 4) — thi hành DATA_CONTRACT 4.5
Ẩn menu + noindex; Bearer `ADMIN_PASSWORD` (env); rate limit 5 lần sai/ip_hash/15 phút → khoá 1 giờ; danh sách `cho_duyet` (bút danh, trường, ngành, nội dung, điểm, thời gian — KHÔNG IP/ip_hash); nút Duyệt/Từ chối → `PUT /api/admin/reviews`. Tiêu chí duyệt hiển thị ngay trong trang (đồng bộ với About).

### 6.6 About `/about`
Đội PathFinders; giải thích "khoảng tham chiếu" và vì sao không phân nhóm cho thang ≠30; quy trình dữ liệu 2 người + chỉ hiện bản ghi approved; tiêu chí kiểm duyệt chia sẻ (nguyên văn DATA_CONTRACT 4.4); chính sách dữ liệu đầy đủ; chu kỳ cập nhật (điểm chuẩn: tháng 7–8 hằng năm; học phí: tháng 6); kênh góp ý/gỡ bài.

## 7. API (Chặng 4) — Pages Functions

- `GET /api/reviews?school_id=` → bài `da_duyet` + điểm TB; không trả `ip_hash`.
- `POST /api/reviews` → validate đủ field, nội dung ≥50 ký tự, `major_id` tồn tại trong catalog (kể cả `nganh-khac`), honeypot rỗng, rate limit 3 bài/ip_hash/giờ; ghi `cho_duyet`; kèm lớp dọn-khi-ghi dự phòng (DATA_CONTRACT 4.3).
- `PUT /api/admin/reviews` → Bearer env; đổi `trang_thai`.
- Worker `workers/cleanup`: cron `0 19 * * *` (UTC — bằng 02:00 giờ VN) — hai lệnh dọn theo DATA_CONTRACT 4.3; binding D1 cùng database.

## 8. Quy tắc hiển thị & logic
1. Render/tính toán chỉ dùng bản ghi `review_status = "approved"` (dữ liệu tĩnh) và `trang_thai = "da_duyet"` (chia sẻ).
2. Mọi bảng tuyển sinh hiện năm + phương thức + thang cạnh từng con số; thiếu dữ liệu → "—", cấm hiện 0.
3. `updated_at` hiện trên mọi trang dữ liệu; tuyển sinh quá 12 tháng → nhãn **"Dữ liệu cần rà soát"** (chuỗi thống nhất hai site theo DATA_CONTRACT 3.3).
4. Ngành thiếu `major_id` hợp lệ → build script báo lỗi (không render "tạm").
5. Chuỗi cấm theo DATA_CONTRACT mục 6 — đặc biệt: không "An toàn/Vừa tầm/Với cao", không "xác suất đỗ/chắc đậu", không "sinh viên thật đánh giá".

## 9. Kế hoạch dữ liệu

- **Chặng 1 (lát cắt dọc):** 3–5 trường — ĐH Tây Nguyên nhập ĐẦU TIÊN; mỗi trường tối thiểu nhập các ngành khớp 3 ngành Chặng 1 của site Nghề (AI, Kế toán, Nông nghiệp CNC) nếu trường có đào tạo.
- **Chặng 3:** 15 trường chọn theo BA TẦNG: (1) gần nhà — ĐH Tây Nguyên, Đà Lạt, Nha Trang, Quy Nhơn; (2) khu vực miền Trung–Nam — Huế, Đà Nẵng, các trường TP.HCM; (3) mục tiêu quốc gia — BK HN, Ngoại thương, Y HN... **Danh sách cuối do PO chốt dựa trên dữ liệu nguyện vọng thực tế của học sinh Ngô Gia Tự 3 năm gần nhất** (thu thập trong Chặng 0), không cố định theo độ nổi tiếng.
- Nguồn: đề án tuyển sinh từng trường (gốc), cổng Bộ GD&ĐT; tuyensinh247 chỉ để đối chiếu phụ.
- Quy trình 2 người: HS-A nhập (`draft`) → HS-B đối chiếu nguồn (`reviewed`) → PO duyệt (`approved`). Thời gian nhập/trường: [ước tính thiết kế 35–45 phút — đo lại khi nhập trường đầu tiên ở Chặng 1, dùng số đo để lập kế hoạch Chặng 3].
- Chu kỳ: điểm chuẩn tháng 7–8 hằng năm; học phí tháng 6; đưa vào lịch cố định của đội.

## 10. Lộ trình (đồng bộ site Nghề)

**Chặng 0 — FIDS:** 3 tình huống chọn trường thật (theo UNIWAY_FIDS_KIT của Sol); ghi nhận thông tin học sinh thật sự cần; PO xác nhận vấn đề → khoá spec. Không code. **Nhiệm vụ dữ liệu riêng song song (không thuộc FIDS Kit): PO trích dữ liệu nguyện vọng 3 năm gần nhất từ hồ sơ tư vấn tuyển sinh của trường** — căn cứ chốt danh sách 15 trường Chặng 3.
**Chặng 1 — Lát cắt dọc:** Home + Schools + SchoolDetail (tab Tuyển sinh) + ScoreMatch với 3–5 trường; nhận link `?major=` từ site Nghề; chạy tốt trên điện thoại thật của học sinh. Nghiệm thu theo work order S3.
**Chặng 2 — Lõi:** hoàn thiện lọc, About, tích hợp QA checklist S4 (ID, nguồn, hạn dữ liệu, chuỗi cấm), kiểm thử liên kết 2 chiều.
**Chặng 3 — Dữ liệu:** đủ 15 trường theo quy trình 2 người.
**Chặng 4 — Chia sẻ cộng đồng:** D1 + API + form + admin + Worker cron; chỉ bật khi phần tra cứu đã chứng minh hữu ích (PO quyết thời điểm).

## 11. Prompt khởi động cho Codex (chỉ dùng SAU khi Chặng 0 xong và spec APPROVED)

```
Đọc SPEC_UNIWAY_TRUONG_V3.md và UNIWAY_SHARED_DATA_CONTRACT_V1.md, build Chặng 1
theo đúng hai tài liệu. Thứ tự: (1) init React+Vite+Tailwind, (2) cấu trúc thư mục
mục 3 + scripts/check-catalog.mjs gắn prebuild, (3) schools.json production để MẢNG RỖNG; tạo src/data/fixtures/schools.demo.json
với ĐÚNG 2 TRƯỜNG HOÀN TOÀN HƯ CẤU ("Đại học Demo A/B") đúng schema mục 4.1, bản
ghi fixture mang review_status="approved" để render được trong dev; fixture CHỈ
nạp khi import.meta.env.DEV, cấm vào bundle production; dữ liệu THẬT 3–5 trường
(ĐH Tây Nguyên đầu tiên) do CON NGƯỜI nhập sau khi khung chạy; Codex TUYỆT ĐỐI
không tạo dữ liệu mang tên trường thật, (4) build Schools/SchoolDetail với search không dấu + lọc AND +
đọc query ?major= và fragment #hp=&kv= theo DATA_CONTRACT mục 7, (5) build
ScoreMatch thi hành đúng mục 5 — phân nhóm CHỈ thang 30, không quy đổi thang,
không đường nhập thang khac, tính client-side, (6) mobile-first. KHÔNG build phần
Chặng 4 (chia sẻ, admin, API, worker). Tuân thủ chuỗi cấm DATA_CONTRACT mục 6.
```

---

*Hết spec V3. Chờ: Sol cross-review (S2 — cùng lượt với SPEC_UNIWAY_NGHE_V4) → PO duyệt → APPROVED → đủ điều kiện Chặng 0–1.*
