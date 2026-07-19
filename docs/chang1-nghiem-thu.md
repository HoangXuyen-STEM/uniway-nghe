# UniWay Nghề — Nghiệm thu Chặng 1

Ngày tạo: 2026-07-19  
Phạm vi: UniWay Nghề, luồng Home → Quiz → Results → ngành → UniWay Trường.

## Cổng tự động

- [x] `npm run test` PASS — 78 tests.
- [x] `npm run lint` PASS.
- [x] `npm run check-forbidden` PASS.
- [x] `npm run check-assets` PASS; 1 ảnh raster, tất cả ≤200KB.
- [x] `npm run check-catalog` PASS với canonical `uniway-data`.
- [x] `npm run build` PASS (2026-07-19).
- [x] Bản build chặn khi catalog lệch hoặc có chuỗi cấm (đã kiểm thử bằng fixture tạm thời).
- [x] Đã rà warning: 43 nguồn của record `approved` chưa có URL; cần Data/PO bổ sung trước khi công bố dữ liệu nguồn đầy đủ.

## Kiểm tra điện thoại thật — PO/PathFinders thực hiện

Thử tối thiểu trên một Android phổ thông và một thiết bị thứ hai.

- [ ] Home dễ đọc; dòng thời lượng quiz đang ẩn vì chưa có số đo FIDS.
- [ ] Làm đủ 27 câu; nút Likert và đáp án chữ dễ chạm.
- [ ] Back giữ đúng đáp án; reload hiện “Làm tiếp/Làm lại”.
- [ ] Chọn `Chưa rõ`, `Đâu cũng được`, `Khác` không bị lỗi.
- [ ] Results hiển thị archetype, radar, mức sẵn sàng, độ gần hồ sơ và 6 ngành hoặc ít hơn khi dữ liệu ít hơn.
- [ ] Nút “Trường nào đào tạo?” có `major` trong query; `hp`/`kv` chỉ trong fragment.
- [ ] Deep-link `/majors/tri-tue-nhan-tao` mở trực tiếp sau deploy.
- [ ] Chữ dễ đọc, không tràn ngang, thao tác mượt ở mạng chậm.

## Cổng deploy Cloudflare Pages — PO thực hiện

- [ ] Repository GitHub đã kết nối Cloudflare Pages.
- [ ] Build command: `npm run build`.
- [ ] Output directory: `dist`.
- [ ] Preview/production deploy thành công.
- [ ] Đã kiểm tra deep-link trực tiếp trên domain production.
- [ ] Đã kiểm tra Cloudflare build fail với catalog lệch rồi khôi phục bản đúng.

## Hiệu năng

- [x] Chạy Lighthouse mobile trên production preview (2026-07-19): `/` 95, `/quiz` 94, `/results` 98, `/majors/tri-tue-nhan-tao` 90.
- [x] Các route đo đều đạt Performance ≥90. `/results` khi chưa có kết quả được chặn và chuyển sang Quiz trước khi tải bundle biểu đồ; luồng có kết quả vẫn cần xác nhận lại trên điện thoại thật.

## Điều kiện còn chờ

- [ ] FIDS đo thời lượng 27 câu; sau đó điền `QUIZ_DURATION_TEXT` và deploy lại.
- [ ] Work order S3 và QA checklist S4 của Sol (nếu được phát hành) đã đối chiếu bổ sung.
