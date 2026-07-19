# UNIWAY_HANDOFF_TEAMS — Bàn giao tài nguyên cho hai team build (v1.0)

| | |
|---|---|
| **Ngày** | 2026-07-14 · **Người soạn:** Claude · **Duyệt phát hành:** PO (Xuyen) |
| **Tuân thủ** | UNIWAY_TASK_SPLIT_AND_CONVENTIONS phiên bản hiện hành (v1.2) |

> **Nguyên tắc số 1 cho cả hai team:** Codex chỉ BUILD theo spec — không tự viết nội dung, không tự bịa dữ liệu, không đổi thuật ngữ. Mọi câu chữ hiển thị cho người dùng đều đã được quy định trong tài liệu.

---

## GÓI 0 — DÙNG CHUNG (phát cho CẢ HAI team, đọc trước tiên)

| File | Vai trò |
|---|---|
| `UNIWAY_TASK_SPLIT_AND_CONVENTIONS.md` (v1.2) | Bộ luật chung: thuật ngữ chuẩn/cấm (mục A2), dẫn chứng chuẩn (A3), quyền riêng tư (A4) |
| `UNIWAY_SHARED_DATA_CONTRACT_V1.md` (rev 5) | Hợp đồng dữ liệu: schema tuyển sinh, khối kiểm chứng, enum hp/kv + fragment, quy tắc Vừa sức, chính sách chia sẻ, script check-catalog |
| `major_catalog.json` (v1.1.0 — 31 mục) | NGUỒN SỰ THẬT về ID ngành — nạp vào repo `uniway-data`, hai site chỉ giữ bản sao |
| `major_ids.md` | Bản đọc cho người, SINH TỰ ĐỘNG từ catalog — không sửa tay |

**Việc hạ tầng chung làm ĐẦU TIÊN (một bạn kỹ thuật nhất của mỗi team phối hợp):**
1. Tạo GitHub organization + 3 repo: `uniway-data`, `uniway-nghe`, `uniway-truong`.
2. Đẩy `major_catalog.json` + script `gen-ids.mjs` (mã trong DATA_CONTRACT 1.3) vào `uniway-data`.
3. Hai repo site chép bản sao catalog + script `check-catalog.mjs` (DATA_CONTRACT 1.4), điền `CANONICAL_URL` trỏ về raw GitHub của `uniway-data`, gắn vào `prebuild`.
4. Tạo tài khoản Cloudflare (free) — kết nối hai repo site với Cloudflare Pages.

---

## GÓI A — TEAM UNIWAY NGHỀ

| File | Vai trò |
|---|---|
| `SPEC_UNIWAY_NGHE_V4.md` (rev 3) | Spec thực thi — Codex đọc cùng DATA_CONTRACT |
| `UNIWAY_ARCHETYPES_CONTENT_V1.md` (APPROVED) | Nội dung 8 kiểu-hình — Codex chuyển nguyên trạng thành `archetypes.json` theo phụ lục kỹ thuật cuối file |
| `majors_chang1.json` | 3 ngành lát cắt dọc Chặng 1 (nạp vào `majors.json` của site khi build khung) |
| `majors.json` (P1-v1.1, 30 ngành) | Dữ liệu đầy đủ — CHỈ nạp ở Chặng 3, giữ làm tài liệu tham khảo trước đó |
| `UNIWAY_ADVISOR_GPT_SETUP.md` | Cài custom GPT — KHÔNG thuộc phạm vi build web, PO tự cài ở giai đoạn sau |

**Prompt khởi động Codex:** dùng nguyên văn mục 12 của spec. **Điều kiện nổ máy:** Chặng 0 (FIDS) xong + spec APPROVED — trước đó team chỉ làm hạ tầng Gói 0.

## GÓI B — TEAM UNIWAY TRƯỜNG

| File | Vai trò |
|---|---|
| `SPEC_UNIWAY_TRUONG_V3.md` (rev 3) | Spec thực thi — Codex đọc cùng DATA_CONTRACT |

**Prompt khởi động Codex:** nguyên văn mục 11 của spec. Lưu ý ba điều Codex hay làm sai đã chặn sẵn trong prompt: (1) schools.json production để RỖNG, demo nằm trong fixture dev-only; (2) không build phần Chặng 4 (chia sẻ/admin/API/worker); (3) không tạo dữ liệu mang tên trường thật.

**Nhiệm vụ dữ liệu của team (song song code):** chuẩn bị quy trình 2 người nhập trường (HS-A nhập → HS-B đối chiếu → PO duyệt); ĐH Tây Nguyên nhập đầu tiên khi khung chạy.

## KHÔNG PHÁT CHO TEAM (bản lịch sử, đã bị thay thế — phát nhầm sẽ gây build sai)

`SPEC_UNIWAY_NGHE_V3.md` · `SPEC_UNIWAY_TRUONG_V2.md` · `UNIWAY_BIG_FIVE_DESIGN_v1.md` · `MAJORS_P1_SAMPLE_3.md` · `MAJORS_P1_BATCH1/2/3.json` · `UNIWAY_PATCH_R2.md` (đã áp dụng)

---

## TÀI NGUYÊN CÒN THIẾU — chờ PO/Sol (thứ tự ưu tiên)

| # | Thiếu | Ai | Chặn gì |
|---|---|---|---|
| 1 | **Xác nhận 2 link nguồn** (MOE + SCMP) để 4 record `reviewed` → `approved` | PO — một câu trả lời | Chặn Chặng 1 site Nghề: ngành Trí tuệ Nhân tạo (1/3 ngành lát cắt) không render được theo quy tắc "chỉ approved" |
| 2 | **UNIWAY_FIDS_KIT_V1** (S1) + bài thử bấm giờ | Sol | Chặn Chặng 0 → chặn lệnh nổ máy Codex của CẢ HAI team |
| 3 | **Work order S3 + QA checklist S4** | Sol (sau Chặng 0) | Chặn nghiệm thu Chặng 1 |
| 4 | **Quyết định vận hành:** tên miền 2 site; ai giữ tài khoản Cloudflare/GitHub org; giá trị `ADMIN_PASSWORD`, `IP_SALT` | PO | Chặn deploy lần đầu |
| 5 | **Logo UniWay + bộ ảnh/icon** (logo trường, icon archetype) | PO giao team thiết kế trong 2 nhóm | Không chặn code — khung chạy được với placeholder |
| 6 | **Dữ liệu nguyện vọng 3 năm** từ hồ sơ tư vấn của trường | PO (nhiệm vụ riêng, song song Chặng 0) | Chặn chốt danh sách 15 trường Chặng 3 |

## TRÌNH TỰ TỔNG (dán vào nhóm chung hai team)

```
Tuần này:  Gói 0 (hạ tầng) ← hai team cùng làm · PO xác nhận 2 link · Sol giao FIDS Kit
Chặng 0:   FIDS với học sinh thật (không code) + PO trích dữ liệu nguyện vọng
Khoá spec: PO xác nhận vấn đề → hai spec chuyển APPROVED
Chặng 1:   Codex build lát cắt dọc hai site (prompt trong spec) → nghiệm thu theo S3
Chặng 2–3: Lõi + dữ liệu thật (quy trình 2 người)
Chặng 4:   Chia sẻ cộng đồng (chỉ site Trường, PO quyết thời điểm)
```
