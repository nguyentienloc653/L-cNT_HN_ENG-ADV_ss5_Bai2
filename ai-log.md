# Nhật ký giao việc

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào |
|---|---|---|---|
| 1 | Cùng agent soạn AGENTS.md tối đa 15 dòng, mỗi dòng kiểm được; bỏ dòng code đã kể rõ. (Và chọn làm trọn gói màn thứ 4 "Lịch theo ngày".) | Tạo `AGENTS.md` gồm 12 dòng (1 dòng tiêu đề + 11 quy ước kiểm được), lược bỏ các chi tiết kỹ thuật đã rõ trong mã nguồn (React/Vite, cổng 5190/5191, bảng SQLite). | Kiểm tra số dòng bằng PowerShell `(Get-Content AGENTS.md).Count` ra `12` (<= 15) và rà từng quy ước xem có thể kiểm chứng trực tiếp trên UI/DB. |
| 2 | Đọc kỹ AGENTS.md và mã nguồn hiện có trong dự án starter-booking-app, rồi dựng thêm màn hình thứ 4 là "Lịch theo ngày" (xem toàn bộ lịch đặt phòng của mọi người).<br><br>Yêu cầu chức năng:<br>- Có bộ lọc theo ngày (mặc định là 2026-12-14, có nút hoặc tùy chọn xem tất cả ngày) và lọc theo phòng họp (Tất cả phòng hoặc từng phòng).<br>- Mỗi thẻ lịch hiển thị nội dung cuộc họp, tên phòng, người đặt, ngày và khung giờ.<br>- Khi không có lịch phù hợp bộ lọc, hiển thị trạng thái trống và nút "Đặt phòng" chuyển sang màn Đặt phòng.<br>- Tuân thủ toàn bộ quy ước trong AGENTS.md, giữ nguyên 3 màn cũ, không tự ý sửa hay xóa dữ liệu mẫu.<br><br>Sau khi làm xong, chạy `npm run build` để kiểm tra biên dịch không lỗi và tóm tắt ngắn gọn các tệp đã tạo/sửa. | Tạo `src/DailySchedule.jsx` và cập nhật `src/main.jsx`, `src/styles.css`; chạy `npm run build` thoát mã `0`. | Mở trình duyệt tại `http://localhost:5190` ở desktop (`1280px`) và mobile (`390px`), bấm qua toàn bộ 4 màn, tạo/đổi giờ/hủy 1 lịch test, tắt server API để kiểm tra trạng thái lỗi, chạy `npm run show:bookings` và tìm `alert`/`confirm`/`prompt` trong `src/*.jsx`. |

## 2. Một chỗ agent làm lệch hoặc làm thiếu

- Lệch gì: Ở trạng thái lỗi của màn `Lịch theo ngày` (`src/DailySchedule.jsx`), thẻ `<p className="error-text">` được đặt bên trong `<div className="empty-state">`. Do quy tắc `.empty-state p { color: var(--muted); }` trong `src/styles.css` có độ ưu tiên CSS cao hơn `.error-text`, chữ thông báo lỗi `"Không tải được dữ liệu lịch đặt phòng"` bị hiển thị màu xám thay vì màu nhấn đỏ `#b3121b`.
- Phát hiện bằng cách nào: Tạm tắt server API (`npm run server`), mở màn `Lịch theo ngày` trên trình duyệt để kích hoạt trạng thái lỗi, chụp ảnh và kiểm tra trực tiếp ảnh chụp `evidence/06-lich-theo-ngay-loi.png`.
- Đã xử lý và kiểm lại ra sao: Thêm bộ chọn `.empty-state .error-text` vào quy tắc `.error-text` trong `src/styles.css`, tải lại `http://localhost:5190` khi API vẫn đang tắt để xác nhận màu chữ tính toán là `rgb(179, 18, 27)` (`#b3121b`), chụp lại `evidence/06-lich-theo-ngay-loi.png` và chạy lại `npm run build` thành công.
