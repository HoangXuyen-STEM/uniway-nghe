# UNIWAY_SHARED_DATA_CONTRACT_V1

| | |
|---|---|
| **Tài liệu** | Hợp đồng dữ liệu chung UniWay Nghề × UniWay Trường |
| **Phiên bản** | V1 — rev 5 FINAL |
| **Ngày** | 2026-07-10 |
| **Người soạn** | Claude (technical co-founder) |
| **Người review** | Sol — vòng 1 (10 điểm) + review chéo C2×C3 (X1–X3): đã xử lý toàn bộ |
| **Trạng thái** | **APPROVED** (PO duyệt 2026-07-10) |
| **Tuân thủ** | UNIWAY_TASK_SPLIT_AND_CONVENTIONS v1.1 (mục A + tu chính) |

**Changelog rev 4 (PO quyết 4 điểm sau review chéo C2×C3 của Sol):**
- [Sol X1, X2] Mục 7 mới: enum máy-đọc cho ngữ cảnh `hp`/`kv` + truyền bằng **URL fragment** (không qua query string) để dữ liệu tài chính không lọt log máy chủ.
- [Sol T1 — PO chọn phương án Claude] Mục 3 bổ sung phạm vi hai tầng: khối kiểm chứng ĐẦY ĐỦ ở cấp trường + cấp bản ghi `tuyen_sinh`; record `nganh_hoc` mang metadata NHẸ (`updated_at`, `review_status`).
- [Sol T2] Mục 2.3 bổ sung quy tắc `scale: "khac"` và định nghĩa thang 40.
- [Sol T5 — PO chốt SLA] Mục 4.4: cam kết duyệt chia sẻ trong 48 giờ.
- [Sol X3] Chuỗi nhãn quá hạn thống nhất toàn hệ thống: **"Dữ liệu cần rà soát"** (ngưỡng vẫn 8 tháng site Nghề / 12 tháng tuyển sinh).
- [Sol N3, T3 — PO duyệt] Ước tính thiết kế được phép trong spec khi gắn nhãn kiểm chứng: "mục tiêu thiết kế — đo tại Chặng 0/1".

**Changelog rev 5:** [R2-03] dẫn chứng Trung Quốc về đúng nguyên văn A3.1. [R2-05] phạm vi quét chuỗi cấm giới hạn ở nội dung render cho người dùng. [B1] giờ cron đổi sang UTC (02:00 VN = 19:00 UTC); bốn cột điểm chia sẻ bắt buộc. [B4] quy tắc hiển thị nhiều program trùng hệ quy chiếu.

**Changelog rev 2 (đối chiếu review Sol vòng 1):**
- [Sol #1] Bản canonical chuyển sang repo dùng chung `uniway-data`; hai site chỉ giữ bản sao có kiểm tra hash.
- [Sol #2] ⚖️ ĐIỂM CHỜ PO QUYẾT — hai phương án metadata cho record catalog (mục 1.2b).
- [Sol #3] Khối kiểm chứng A1.3 áp đầy đủ cho từng bản ghi `tuyen_sinh`; mục 3 đổi phạm vi thành "ngành, trường và tuyển sinh".
- [Sol #4] Dẫn chứng Trung Quốc dùng NGUYÊN VĂN A3.1.
- [Sol #5] Bốn đoạn vá viết lại quanh câu nguyên văn; nhận định bổ sung gắn `sources[]` hoặc `[cần nguồn]`.
- [Sol #6] Dọn `ip_hash` bằng Cloudflare Worker + Cron Trigger chạy hằng ngày; dọn-khi-ghi hạ xuống vai trò dự phòng.
- [Sol #7] `major_id NOT NULL`; catalog bổ sung mục `nganh-khac` cho người chia sẻ học ngành ngoài danh mục.
- [Sol #8] Bổ sung mục 4.5 — hợp đồng truy cập trang admin.
- [Sol #9] Phân nhóm Vừa sức CHỈ áp dụng thang 30; thang khác chỉ hiển thị chênh lệch cùng thang (theo đề xuất Sol, chờ PO xác nhận).
- [Sol #10] Mở rộng danh sách chuỗi cấm phủ toàn bộ A2–A3.

---

## 1. `major_catalog.json` — nguồn sự thật duy nhất về ngành

### 1.1 Vị trí và cơ chế đồng bộ [sửa theo Sol #1]

- **Bản gốc (canonical):** repo dùng chung **`uniway-data`** (GitHub, cùng tổ chức với hai repo site), file duy nhất quan trọng: `major_catalog.json` + script `gen-ids.mjs`. Chỉ được sửa tại đây; mọi thay đổi qua pull request để có lịch sử.
- **URL chuẩn để đối chiếu:** `https://raw.githubusercontent.com/<org>/uniway-data/main/major_catalog.json` — trung lập, không phụ thuộc site nào đã deploy hay chưa.
- **Hai site đều là BẢN SAO:** `uniway-nghe/src/data/major_catalog.json` và `uniway-truong/src/data/major_catalog.json`, không sửa tay.
- **Cơ chế chống lệch:** CẢ HAI repo site có script `npm run check-catalog` (mục 1.4) so sánh hash bản sao với URL chuẩn; gắn vào `prebuild` → **không thể deploy bất kỳ site nào khi catalog lệch**.
- `major_ids.md` SINH TỰ ĐỘNG bằng `node scripts/gen-ids.mjs` trong repo `uniway-data`, dòng đầu: `<!-- FILE SINH TỰ ĐỘNG TỪ major_catalog.json — KHÔNG SỬA TAY -->`.

### 1.2 Schema

```json
{
  "catalog_version": "1.1.0",
  "updated_at": "2026-07-10",
  "majors": [
    {
      "id": "khoa-hoc-may-tinh",
      "ten_chuan": "Khoa học Máy tính",
      "cac_ten_khac": ["KHMT", "Computer Science"],
      "nhom_nganh": "cong_nghe",
      "trang_thai": "active",
      "updated_at": "2026-07-10",
      "review_status": "approved"
    },
    {
      "id": "nganh-khac",
      "ten_chuan": "Ngành khác (ngoài danh mục)",
      "cac_ten_khac": [],
      "nhom_nganh": "khac",
      "trang_thai": "active",
      "updated_at": "2026-07-10",
      "review_status": "approved"
    }
  ]
}
```

**Quy tắc:**
- `id`: khớp regex `^[a-z0-9]+(-[a-z0-9]+)*$`; **không bao giờ xoá/đổi ID** — ngừng dùng thì `trang_thai: "retired"`.
- `nganh-khac` [mới, theo Sol #7]: ID hệ thống cố định, dùng cho form chia sẻ khi người viết học ngành chưa có trong danh mục; KHÔNG dùng trong `majors.json`/matching.
- `catalog_version` theo semver; đổi schema = tăng major, buộc cập nhật cả hai spec.
- **Quy trình thêm ngành:** PR vào `uniway-data` → PO duyệt merge → chạy `gen-ids` → hai site copy bản mới → `check-catalog` PASS → mới được nhập dữ liệu dùng ID đó.

### 1.2b Mức metadata cho record catalog — ĐÃ CHỐT: Phương án B (PO duyệt 2026-07-10)

Record catalog mang metadata nhẹ: `updated_at` + `review_status` (như schema 1.2). Khối kiểm chứng đầy đủ A1.3 (`sources[]`, `reviewed_by`...) áp dụng cho **dữ liệu khẳng định sự thật**: `majors.json`, `schools.json`, bản ghi `tuyen_sinh`. Lý do: catalog là danh mục định danh (ánh xạ ID↔tên), không phải khẳng định sự thật cần trích nguồn.

### 1.3 Script sinh `major_ids.md` (đặt trong repo `uniway-data`)

```js
// scripts/gen-ids.mjs — chạy: node scripts/gen-ids.mjs
import { readFileSync, writeFileSync } from "node:fs";
const cat = JSON.parse(readFileSync("major_catalog.json", "utf8"));
const groups = {};
for (const m of cat.majors) (groups[m.nhom_nganh] ??= []).push(m);
let md = `<!-- FILE SINH TỰ ĐỘNG TỪ major_catalog.json — KHÔNG SỬA TAY -->\n`;
md += `# major_ids.md — Bảng ID ngành chuẩn (catalog v${cat.catalog_version}, ${cat.updated_at})\n\n`;
for (const [g, ms] of Object.entries(groups)) {
  md += `## ${g} (${ms.length})\n\n| ID | Tên chuẩn | Tên khác | Trạng thái |\n|---|---|---|---|\n`;
  for (const m of ms) md += `| \`${m.id}\` | ${m.ten_chuan} | ${m.cac_ten_khac.join(", ")} | ${m.trang_thai} |\n`;
  md += `\n`;
}
writeFileSync("major_ids.md", md);
console.log(`Đã sinh major_ids.md — ${cat.majors.length} ngành.`);
```

### 1.4 Script kiểm lệch (đặt ở CẢ HAI repo site) [sửa theo Sol #1]

```js
// scripts/check-catalog.mjs — chạy: node scripts/check-catalog.mjs
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
const CANONICAL_URL = "https://raw.githubusercontent.com/<org>/uniway-data/main/major_catalog.json";
const local = readFileSync("src/data/major_catalog.json", "utf8");
const remote = await (await fetch(CANONICAL_URL)).text();
const h = s => createHash("sha256").update(s.trim()).digest("hex");
if (h(local) !== h(remote)) {
  console.error("FAIL: catalog LỆCH bản gốc uniway-data.\nCách sửa: tải bản mới từ " + CANONICAL_URL + " ghi đè src/data/major_catalog.json");
  process.exit(1);
}
console.log("PASS: catalog khớp bản gốc.");
```

---

## 2. Schema dữ liệu tuyển sinh (site Trường)

### 2.1 Bản ghi `tuyen_sinh` [sửa theo Sol #3 — khối kiểm chứng đầy đủ từng bản ghi]

```json
"tuyen_sinh": [
  {
    "year": 2025,
    "method": "diem_thi_thpt",
    "subject_group": "A00",
    "score": 26.8,
    "scale": 30,
    "program": "chuong_trinh_chuan",
    "sources": [
      { "title": "Đề án tuyển sinh ĐH Bách Khoa TP.HCM 2025", "url": "https://...", "accessed_at": "2026-07-10" }
    ],
    "updated_at": "2026-07-10",
    "reviewed_by": "HS-A (nhập), HS-B (đối chiếu)",
    "review_status": "approved"
  }
]
```

### 2.2 Giá trị chuẩn (enum — CẤM giá trị ngoài danh sách)

| Trường | Giá trị hợp lệ | Ghi chú |
|---|---|---|
| `method` | `diem_thi_thpt` \| `hoc_ba` \| `danh_gia_nang_luc` \| `xet_tuyen_ket_hop` | |
| `scale` | `30` \| `40` \| `1200` \| `150` \| `khac` | `khac` bắt buộc kèm `scale_note` |
| `subject_group` | mã tổ hợp chuẩn của Bộ hoặc `null` | `null` khi phương thức không dùng tổ hợp |
| `program` | `chuong_trinh_chuan` \| `chat_luong_cao` \| `tien_tien` \| `lien_ket_quoc_te` | |
| `score` | số > 0, bắt buộc | không có điểm → KHÔNG tạo bản ghi |
| `sources[]`, `updated_at`, `reviewed_by`, `review_status` | theo mục 3 | bắt buộc từng bản ghi |

### 2.3 Quy tắc so sánh của công cụ "Vừa sức"

1. Chỉ so điểm học sinh với bản ghi trùng CẢ BA: `method` + `subject_group` + `scale`, và bản ghi phải `review_status = "approved"`.
2. Không trùng đủ ba → hiển thị: *"Không đủ dữ liệu để so sánh theo phương thức/tổ hợp của bạn"* + liệt kê (không so) các phương thức khác trường có.
3. **Cấm mọi quy đổi giữa các thang điểm.**
4. [PO duyệt 2026-07-10] **Phân nhóm 3 mức CHỈ áp dụng thang 30:** "Tham khảo an toàn" (điểm ≥ score + 1.5), "Cân nhắc phù hợp" (score − 0.5 ≤ điểm < score + 1.5), "Có thể thử sức" (score − 2.5 ≤ điểm < score − 0.5). **Thang khác (40/1200/150):** không phân nhóm — chỉ hiển thị điểm của em, điểm bản ghi và mức chênh lệch cùng thang, kèm câu "Bạn tự đối chiếu — hệ thống chưa phân nhóm cho thang điểm này." Quy tắc phân nhóm cho thang khác (nếu có sau này) phải được PO duyệt thành phụ lục riêng.
5. Mọi kết quả kèm nhãn **"khoảng tham chiếu — dựa trên dữ liệu năm {year}, không phải dự đoán"**. Ô năm không có bản ghi → "—" (cấm hiện 0). Luôn ghi rõ năm + phương thức cạnh mỗi con số.
6. [rev 4 — Sol T2] **Thang `40`** được định nghĩa: tổ hợp thi THPT có môn nhân hệ số 2 theo đề án của trường — bản ghi thang 40 bắt buộc kèm `scale_note` nêu môn nhân hệ số (VD: "Toán ×2"). **Thang `khac`**: không bao giờ phân nhóm, không bao giờ so sánh; chỉ hiển thị điểm bản ghi + `scale_note` (bắt buộc) để học sinh tự đối chiếu với nguồn. Form Vừa sức KHÔNG có đường nhập cho thang `khac`.
7. [rev 5 — Sol B4] Cùng một ngành có NHIỀU bản ghi trùng cả method + subject_group + scale nhưng khác `program`: hiển thị TỪNG bản ghi thành dòng riêng, ghi rõ tên chương trình cạnh điểm. CẤM gộp, CẤM tự chọn một bản ghi đại diện.

---

## 3. Khối kiểm chứng nguồn — áp dụng mọi bản ghi NGÀNH, TRƯỜNG và TUYỂN SINH [sửa theo Sol #3]

### 3.1 Schema

```json
"sources": [
  { "title": "...", "url": "https://...", "accessed_at": "YYYY-MM-DD" }
],
"updated_at": "YYYY-MM-DD",
"reviewed_by": "tên người duyệt (nhập/đối chiếu nếu quy trình 2 người)",
"review_status": "draft | reviewed | approved"
```

### 3.2 Vòng đời

`draft` (AI/HS soạn) → `reviewed` (người thứ hai đối chiếu nguồn) → `approved` (PO duyệt). **Chỉ bản ghi `approved` được hiển thị/tham gia tính toán** trên cả hai site.

### 3.2b Phạm vi áp dụng trong `schools.json` [rev 4 — PO chọn phương án hai tầng, 2026-07-10]

- **Khối kiểm chứng ĐẦY ĐỦ** (`sources[]`, `updated_at`, `reviewed_by`, `review_status`): cấp TRƯỜNG (thông tin chung) và cấp TỪNG BẢN GHI `tuyen_sinh` — nơi nguồn thực sự phân nhánh theo năm/phương thức.
- **Metadata NHẸ** (`updated_at`, `review_status`): từng record `nganh_hoc` (tên ngành theo trường, mã ngành, học phí) — nguồn của tầng này trùng với đề án tuyển sinh đã khai ở cấp trường. Quy tắc "chỉ render `approved`" áp dụng đủ CẢ BA tầng.
- Lý do (ghi để hai AI cùng hiểu): tránh tầng kiểm chứng thứ ba trùng nguồn mà đội học sinh phải bảo trì; học sinh dùng web được khuyến khích tự kiểm chứng thêm qua nguồn cấp trường.

### 3.3 Hạn dữ liệu [rev 4 — thống nhất chuỗi theo Sol X3]

- Mọi trang hiển thị `updated_at`. Nhãn quá hạn dùng MỘT chuỗi duy nhất trên cả hai site: **"Dữ liệu cần rà soát"**. Ngưỡng: site Nghề — 8 tháng; site Trường (tuyển sinh) — 12 tháng.
- `majors.json` khi vá P1-v1.1 (C4): chuyển phần "Nguồn: ..." dạng chữ trong `suc_song_ghi_chu`/`muc_luong_tham_khao` sang khối `sources[]` cấp record; ghi chú giữ phần giải thích.

---

## 4. Chính sách dữ liệu tính năng "Chia sẻ" (site Trường)

### 4.1 Dữ liệu thu và không thu

| Thu | Không thu |
|---|---|
| Bút danh (≤30 ký tự) | ❌ Họ tên thật |
| Năm nhập học; `major_id` chọn từ catalog — có mục "Ngành khác (ngoài danh mục)" [Sol #7] | ❌ Email |
| Điểm 4 tiêu chí + nội dung ≥50 ký tự | ❌ SĐT, lớp, trường THPT |
| `ip_hash` = SHA-256(IP + salt trong env `IP_SALT`) — chỉ chống spam | ❌ IP thô (không lưu, không trả về API, không hiển thị kể cả admin) |

### 4.2 Schema bảng `reviews` [sửa theo Sol #7]

```sql
CREATE TABLE reviews (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  school_id TEXT NOT NULL,
  major_id TEXT NOT NULL,               -- ID từ catalog; "nganh-khac" nếu ngoài danh mục
  but_danh TEXT NOT NULL,
  nam_nhap_hoc INTEGER NOT NULL,
  diem_tong_quan INTEGER NOT NULL CHECK(diem_tong_quan BETWEEN 1 AND 5),
  diem_giang_vien INTEGER NOT NULL CHECK(diem_giang_vien BETWEEN 1 AND 5),
  diem_csvc INTEGER NOT NULL CHECK(diem_csvc BETWEEN 1 AND 5),
  diem_viec_lam INTEGER NOT NULL CHECK(diem_viec_lam BETWEEN 1 AND 5),
  noi_dung TEXT NOT NULL,
  ip_hash TEXT,
  ngay_gui TEXT DEFAULT (datetime('now')),
  trang_thai TEXT DEFAULT 'cho_duyet' CHECK(trang_thai IN ('cho_duyet','da_duyet','tu_choi'))
);
CREATE INDEX idx_reviews_school ON reviews(school_id, trang_thai);
```
API `POST` phải kiểm tra `major_id` tồn tại trong catalog (kể cả `nganh-khac`) trước khi ghi.

### 4.3 Thời hạn lưu và dọn dẹp [sửa theo Sol #6]

- **Cơ chế chính:** Cloudflare **Worker riêng với Cron Trigger** chạy `0 19 * * *` (Cron Cloudflare tính theo UTC — 19:00 UTC = 02:00 giờ Việt Nam hôm sau), binding cùng database D1, thực thi:
  `UPDATE reviews SET ip_hash = NULL WHERE ngay_gui < datetime('now','-30 days');`
  `DELETE FROM reviews WHERE trang_thai = 'tu_choi' AND ngay_gui < datetime('now','-90 days');`
  (Cron Trigger có ở gói free của Cloudflare Workers; nếu khi triển khai phát hiện giới hạn nào khiến không dùng được → BÁO PO, không tự thay bằng cơ chế yếu hơn.)
- **Dự phòng:** logic dọn-khi-ghi trong `POST /api/reviews` giữ lại như lớp thứ hai.
- Rate limit: tối đa 3 bài/`ip_hash`/giờ + honeypot ẩn trong form.

### 4.4 Hiển thị và minh bạch

- Nhãn khu vực: **"Chia sẻ đã được PathFinders kiểm duyệt"** (nguyên văn). Mỗi bài: bút danh, ngành, năm nhập học, thời gian đăng.
- [rev 4 — PO chốt SLA 2026-07-10] **Cam kết duyệt: trong vòng 48 giờ** kể từ khi gửi. Câu hiển thị sau khi gửi: "Cảm ơn! Chia sẻ sẽ được PathFinders duyệt trong 48 giờ." Yêu cầu vận hành kèm theo: đội PathFinders phân lịch trực duyệt tối thiểu 1 lần/ngày (kể cả cuối tuần, chia ca); nếu thực tế Chặng 4 cho thấy không giữ nổi SLA → báo PO điều chỉnh con số, không âm thầm để trễ.
- Tại form: khối chính sách 4 ý — *thu gì / để làm gì / giữ bao lâu / liên hệ gỡ bài qua đâu*.
- Tiêu chí kiểm duyệt công khai ở About: từ chối xúc phạm cá nhân, thông tin không kiểm chứng nêu đích danh người thật, quảng cáo, spam; chấp nhận trải nghiệm cá nhân tích cực lẫn tiêu cực nêu lịch sự.

### 4.5 Hợp đồng truy cập trang admin [mới, theo Sol #8]

- Đường dẫn `/admin` ẩn khỏi menu và sitemap; `noindex`.
- Xác thực: `Authorization: Bearer <ADMIN_PASSWORD>` — password chỉ tồn tại trong env variable Cloudflare, cấm hardcode, cấm log.
- Rate limit đăng nhập: tối đa 5 lần thử sai/`ip_hash`/15 phút → khoá tạm 1 giờ.
- Trang admin và mọi API admin: không hiển thị, không trả về IP thô hay `ip_hash`; chỉ hiện thời gian gửi và nội dung phục vụ duyệt.
- Đổi `ADMIN_PASSWORD` khi có thành viên rời nhóm PathFinders.

---

## 5. PHỤ LỤC A — Đính chính dẫn chứng Trung Quốc [sửa theo Sol #4, #5]

### 5.1 Phiên bản chuẩn — dùng NGUYÊN VĂN A3.1, không diễn giải thêm

> "Từ năm 2012, các đại học Trung Quốc đã bổ sung khoảng 21.000 chương trình đào tạo và hủy hoặc tạm dừng khoảng 12.000 chương trình không còn phù hợp."
> Nguồn: Bộ Giáo dục Trung Quốc, en.moe.gov.cn, 01/2025.

CẤM: mốc "2021–2025", "12.200", "10.200", ">30%".

### 5.2 Bốn record vá (C4) — nội dung thay thế, viết quanh câu nguyên văn

Quy tắc chung khi vá: (a) câu dẫn chứng dùng NGUYÊN VĂN 5.1; (b) nhận định bổ sung phải có mục tương ứng trong `sources[]` của record; (c) nhận định chưa có nguồn xác minh được → thay bằng `[cần nguồn]` và báo PO trước khi approve.

| Record | Nội dung `suc_song_ghi_chu` thay thế | `sources[]` kèm theo |
|---|---|---|
| `quan-tri-kinh-doanh` | "Từ năm 2012, các đại học Trung Quốc đã bổ sung khoảng 21.000 chương trình đào tạo và hủy hoặc tạm dừng khoảng 12.000 chương trình không còn phù hợp; nhóm ngành quản trị nằm trong diện bị rà soát do dư cung cử nhân kiến thức chung chung `[cần nguồn cho vế 'nhóm quản trị bị rà soát' — PO xác nhận]`. VN chưa cắt nhưng cùng logic thị trường... (giữ nguyên phần còn lại về nhánh sống khoẻ)" | MOE en.moe.gov.cn 01/2025 |
| `ngon-ngu-anh` | "Từ năm 2012, các đại học Trung Quốc đã bổ sung khoảng 21.000 chương trình đào tạo và hủy hoặc tạm dừng khoảng 12.000 chương trình không còn phù hợp; các ngành ngoại ngữ đơn thuần chịu áp lực rà soát khi AI dịch thuật phát triển `[cần nguồn cho vế 'ngoại ngữ chịu áp lực rà soát' — PO xác nhận]`. Biên dịch tài liệu thông thường đang là một trong những việc bị thay thế nhanh nhất (WEF 2025)... (giữ nguyên phần còn lại)" | MOE 01/2025; WEF Future of Jobs 2025 |
| `tri-tue-nhan-tao` | "Nhóm ngành được mở mới nhiều nhất toàn cầu. Từ năm 2012, các đại học Trung Quốc đã bổ sung khoảng 21.000 chương trình đào tạo và hủy hoặc tạm dừng khoảng 12.000 chương trình không còn phù hợp — làn sóng bổ sung gần đây hướng mạnh vào các lĩnh vực chiến lược mới nổi `[cần nguồn cho vế 'hướng vào lĩnh vực chiến lược' — PO xác nhận]`; Việt Nam các ĐH lớn liên tục mở rộng chỉ tiêu AI và dữ liệu (đề án tuyển sinh 2025–2026)." | MOE 01/2025; đề án tuyển sinh các trường VN |
| `ky-thuat-co-dien-tu` | "Làn sóng dịch chuyển sản xuất về VN + xu hướng robot hoá nhà máy tạo nhu cầu lớn và kéo dài. Trung Quốc đã mở các chương trình đào tạo về 'trí tuệ hiện thân' (robot + AI) `[cần nguồn — PO xác nhận link Tân Hoa Xã/SCMP trước khi approve]` — tín hiệu về hướng đi của khu vực." | [cần nguồn]; báo cáo FDI sản xuất VN |

> **Trạng thái thi hành C4 (2026-07-10):** ĐÃ THI HÀNH trong majors.json P1-v1.1. Toàn bộ vế [cần nguồn] đã giải quyết bằng nguồn thật: MOE (en.moe.gov.cn/news/media_highlights/202501/t20250121_1176522.html) và SCMP (scmp.com/economy/china-economy/article/3356913/). 4 record ở trạng thái `reviewed` chờ PO xác nhận 2 link → chuyển `approved`.

---

## 6. Checklist tuân thủ (đầu vào cho S4) [mở rộng theo Sol #10]

Kiểm tra tự động được:
- [ ] Mọi `major_id` trong dữ liệu hai site tồn tại trong `major_catalog.json` (bản khớp URL chuẩn)
- [ ] `check-catalog` PASS ở CẢ HAI repo trước mỗi lần deploy
- [ ] Mọi bản ghi `tuyen_sinh` đủ trường, enum hợp lệ, `score` > 0, có khối kiểm chứng đầy đủ
- [ ] Render/tính toán chỉ dùng bản ghi `review_status = "approved"`
- [ ] Bảng `reviews`: không cột email/họ tên/IP thô; `major_id NOT NULL`
- [ ] **Chuỗi cấm không xuất hiện trong NỘI DUNG RENDER CHO NGƯỜI DÙNG** (src/, public/, chuỗi UI, JSON hiển thị). Tài liệu spec/quy ước/changelog/test được phép chứa chuỗi cấm để mô tả điều cấm — QA dùng allowlist theo đường dẫn (*.md tài liệu, tests/): "% phù hợp", "tỷ lệ đỗ", "xác suất đỗ", "chắc đậu", "trắc nghiệm Big Five", "bài đo Big Five", "trắc nghiệm tâm lý", "sinh viên thật đánh giá", "review xác thực", "An toàn"/"Vừa tầm"/"Với cao" (tên nhóm cũ), "ngành chết", "ngành hết thời", "sắp bị xoá", "12.200", "10.200", "2021–2025" (ngữ cảnh dẫn chứng TQ), ">30%" (ngữ cảnh dẫn chứng TQ), "MBTI", "INTJ" và các mã 16 kiểu, "Holland", "RIASEC"
- [ ] Không chuỗi "FDE" xuất hiện trên UI chính (chỉ được phép ở trang phương pháp)

Kiểm tra thủ công (PO/PathFinders):
- [ ] Nhãn 3 nhóm Vừa sức + dòng "khoảng tham chiếu" đúng nguyên văn; thang ≠30 không phân nhóm
- [ ] Khối chính sách 4 ý tại form chia sẻ
- [ ] `major_ids.md` có dòng "FILE SINH TỰ ĐỘNG"
- [ ] Trang admin không lộ IP/ip_hash

---

## 7. Chuyển ngữ cảnh giữa hai site — enum `hp`/`kv` và URL fragment [rev 4 — Sol X1, X2]

### 7.1 Nguyên tắc riêng tư
`hp` phản ánh khả năng tài chính gia đình của trẻ vị thành niên. Query string bị ghi vào log máy chủ/CDN → **CẤM đặt `hp`, `kv` trong query string.** Chỉ `major` (ID ngành — không nhạy cảm) đi qua query. `hp`, `kv` truyền bằng **URL fragment** (phần sau dấu `#`) — trình duyệt không bao giờ gửi fragment lên server.

### 7.2 Định dạng liên kết chuẩn (site Nghề → site Trường)
```
https://<domain-truong>/schools?major=<major_id>#hp=<hp_enum>&kv=<kv_enum>
```
Site Trường đọc fragment bằng `location.hash` phía client; CẤM gửi giá trị fragment lên bất kỳ API/analytics nào.

### 7.3 Bảng enum và ánh xạ (khoá — cấm chuỗi tiếng Việt trong tham số)

| Nguồn (Phần C site Nghề) | Enum | Site Trường ánh xạ thành |
|---|---|---|
| "Dưới 20 triệu/năm" | `hp=duoi20` | pre-set bộ lọc học phí "Dưới 20tr" (người dùng đổi được) |
| "20–50 triệu/năm" | `hp=20den50` | pre-set "20–50tr" |
| "Trên 50 triệu/năm" | `hp=tren50` | pre-set "Trên 50tr" |
| "Chưa rõ" hoặc bỏ qua | không đính `hp` | không pre-set |
| "Gần nhà (Tây Nguyên–miền Trung)" | `kv=gannha` | bật bộ lọc "Gần Đắk Lắk" (người dùng tắt được) |
| "TP lớn" | `kv=tplon` | không tự lọc; hiện chip gợi ý "Bạn quan tâm trường ở thành phố lớn?" |
| "Đâu cũng được" | không đính `kv` | không tác động |

Giá trị enum ngoài bảng → site Trường bỏ qua trong im lặng (không lỗi, không log).

### 7.4 Ánh xạ khối thi (Sol N4 — dùng nội bộ site Nghề)
Câu c_dm lưu MẢNG mã tổ hợp chuẩn, không lưu chuỗi hiển thị: "A00-A01" → `["A00","A01"]`; "B00" → `["B00"]`; "C00" → `["C00"]`; "D01" → `["D01"]`; "Khác" → `[]` (không ưu tiên sắp xếp). Khớp với `to_hop_mon` của ngành bằng phép giao khác rỗng.

---

*Hết hợp đồng — V1 rev 4 FINAL, APPROVED. C2, C3, C4 và mọi work order tham chiếu bản này.*
