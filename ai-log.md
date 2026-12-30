# Nhật ký giao việc

## 1. Lời giao đã dùng

Các trích đoạn dưới đây thuộc cùng một yêu cầu gửi cho Codex. Các bước được thực hiện lần lượt trong một phiên.

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào và quyết gì |
|---|---|---|---|
| 1 | **Đỏ:** giao viết test cho ba tiêu chí rồi dừng, chưa sửa code. Đọc dòng lỗi từng test. Test nào qua ngay thì giải thích vì sao. | 4 test cho 3 tiêu chí | Đọc [log Đỏ](evidence/red.txt), thấy 3 lỗi đúng với quy tắc cần sửa. |
| 2 | Xem `git status` (tệp test mới sẽ ở mục chưa theo dõi), rồi **commit riêng tệp test** để sau này so được. | [Trạng thái Git](evidence/status-red.txt) | Chỉ thêm tests/cancellation.test.js vào commit b17f6b6. |
| 3 | **Xanh:** giao viết code, không sửa tệp test. Tự chạy `npm test`, xem `git diff --stat`. Commit. | Máy chủ lọc theo giờ bắt đầu, giao diện đóng hộp xác nhận để hiện lỗi. | 12/12 qua. [Diff](evidence/diff-green.txt) chỉ gồm 2 tệp ứng dụng. |
| 4 | **Dọn:** giao dọn phần vừa thêm, không đổi hành vi; chạy lại test. | Tách hàm cancelFutureBookings | Kiểm tra nơi gọi hàm, chạy lại 12 test và so thư mục tests với b17f6b6, không có thay đổi. |
| 5 | Đặt một lịch ngày hôm qua và một lịch ngày mai, bấm hủy cả hai trên web, chụp màn hình. | Ba ảnh và [phản hồi API](evidence/web.txt) | Tải lại trang để kiểm tra hai trạng thái đã lưu. |

## 2. Kết quả test

| Mốc | Lệnh | Dòng tổng kết (tests, pass, fail) | Dòng lỗi chính | Commit |
|---|---|---|---|---|
| [Trước khi làm](evidence/baseline.txt) | npm test | 8, 8, 0 | Không | cbb90c1 |
| [Đỏ](evidence/red.txt) | npm test | 12, 9, 3 | Hai lần nhận 200/cancelled thay vì 409/booked. Chuỗi bị hủy cả 3 buổi. | b17f6b6 |
| [Xanh](evidence/green.txt) | npm test | 12, 12, 0 | Không | dd2413a |
| [Dọn](evidence/refactor.txt) | npm test | 12, 12, 0 | Không | 8926d2e |

## 3. Thử làm hỏng

| Làm hỏng chỗ nào | Test đỏ hay xanh | Mình làm gì tiếp |
|---|---|---|
| Trên bản sao, đổi phép so sánh ngày và giờ bắt đầu từ `>` thành `>=`. | [11 qua, 1 lỗi](evidence/mutation.txt). Lịch đúng phút bắt đầu bị hủy. | Giữ phép so sánh nghiêm ngặt trong bản nộp và chạy lại test. |

## 4. Một chỗ agent làm lệch hoặc làm thiếu

- Lần dọn đầu tiên đã tạo hàm mới nhưng đoạn xử lý cũ vẫn còn nguyên.
- Lệnh thay thế báo lỗi và phần thay đổi chỉ có dòng thêm. Bộ test vẫn xanh vì mã cũ vẫn chạy.
- Đã thay đoạn trùng bằng lời gọi hàm, kiểm tra cả khai báo lẫn nơi gọi và chạy lại toàn bộ test trước khi chốt commit Dọn.

## 5. Giải thích bằng lời của mình

Mỗi test tạo lịch bằng POST, gửi PATCH tới `/api/bookings/:id/cancel` rồi đọc lại bằng GET. Với `single`, ngày mai phải trả 200 và đổi sang cancelled. Hôm qua và đúng phút bắt đầu đều phải trả 409 và giữ booked. Với `following`, test chọn buổi đã qua và kiểm tra chỉ hai buổi tương lai đổi trạng thái, chỉ hai ID đó xuất hiện trong cancelledIds.

Bộ test chưa kiểm tra trường hợp cả chuỗi đã qua hoặc máy khách ở múi giờ khác máy chủ. Giao diện được kiểm tra riêng bằng Chrome.
