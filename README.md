# UniWay Nghề

## Mục tiêu
Dự án **UniWay Nghề** (site Nghề) là ứng dụng hỗ trợ học sinh THPT (đặc biệt tại Tây Nguyên) tự khám phá năng lực bản thân và đối chiếu độ tương hợp với các ngành học trong kỷ nguyên trí tuệ nhân tạo.

## Công nghệ sử dụng (Stack)
- **Framework & Routing:** React v19, React Router v7.
- **Styling:** Tailwind CSS v4.
- **Biểu đồ:** Recharts.
- **Kiểm thử:** Vitest.
- **Hosting:** Cloudflare Pages (tĩnh hoàn toàn, không có cơ sở dữ liệu ở server).
- **Lưu trữ dữ liệu:** `localStorage` tại phía client (Zero dữ liệu cá nhân gửi lên server).

## Cảnh báo quan trọng
- Tài liệu đặc tả (Spec) đang chịu sự quản lý và phê duyệt trực tiếp của Product Owner (PO).
- File `src/data/major_catalog.json` là bản sao và **tuyệt đối không được sửa đổi bằng tay**. Nguồn chuẩn (canonical source of truth) duy nhất nằm ở kho lưu trữ `uniway-data`. Script build/prebuild sẽ chặn deploy nếu phát hiện catalog bị lệch.

## Cách chạy các câu lệnh
- **Chạy môi trường phát triển (Dev):**
  ```bash
  npm run dev
  ```
- **Kiểm tra đồng bộ Catalog:**
  ```bash
  npm run check-catalog
  ```
- **Chạy QA checklist:**
  ```bash
  npm run qa
  ```
- **Chạy Lint (Oxlint):**
  ```bash
  npm run lint
  ```
- **Chạy kiểm thử (Vitest):**
  ```bash
  npm run test
  ```
- **Build ứng dụng:**
  ```bash
  npm run build
  ```

## Cấu trúc thư mục chính
- `public/images/`: Chứa các tài nguyên hình ảnh tĩnh.
- `scripts/`: Chứa các script bổ trợ (`check-catalog.mjs`, `qa-check.mjs`).
- `docs/`: Thư mục lưu trữ các tài liệu đặc tả dự án `.md` và dữ liệu nguồn `.json`.
- `src/components/`: Chứa các React component dùng chung.
- `src/pages/`: Các trang của ứng dụng (`Home`, `Quiz`, `Results`, `Majors`, `MajorDetail`, `About`).
- `src/data/`: Các file dữ liệu cấu hình và danh mục tĩnh.
- `src/utils/`: Logic lõi xử lý tính điểm (`scoring.js`), ghép kiểu-hình (`archetype.js`), đối chiếu ngành (`matching.js`).
- `src/config.js`: Cấu hình tập trung các URL và biến canonical của dự án.
