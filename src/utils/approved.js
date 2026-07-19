// Lọc dữ liệu approved + gắn nhãn "Dữ liệu cần rà soát" (SPEC 6.1, DATA_CONTRACT mục 3).
// Dùng chung cho mọi trang đọc majors.json / schools.json.

const REVIEW_MONTHS = 8; // Quá 8 tháng theo updated_at → cần rà soát.

export function filterApproved(records) {
  return (records || []).filter(r => r && r.review_status === 'approved');
}

// updated_at dạng "YYYY-MM-DD". Trả true nếu bản ghi cũ hơn REVIEW_MONTHS tháng.
export function needsReview(updatedAt, now = new Date()) {
  if (!updatedAt) return false;
  const d = new Date(updatedAt);
  if (Number.isNaN(d.getTime())) return false;
  let months = (now.getFullYear() - d.getFullYear()) * 12 + (now.getMonth() - d.getMonth());
  if (now.getDate() < d.getDate()) months -= 1; // chưa đủ tháng nếu chưa tới ngày.
  return months > REVIEW_MONTHS;
}

// Trả bản sao records approved kèm cờ can_ra_soat.
export function approvedWithReviewFlag(records, now = new Date()) {
  return filterApproved(records).map(r => ({
    ...r,
    can_ra_soat: needsReview(r.updated_at, now)
  }));
}
