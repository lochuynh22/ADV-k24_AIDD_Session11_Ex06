# S11 Bài 06 · Chỉ hủy lịch chưa bắt đầu

## Đọc kết quả Đỏ

| Tiêu chí | Ca kiểm tra | Kết quả trước khi sửa | Giải thích |
|---|---|---|---|
| 1 | Ngày mai | Qua ngay, 200 và cancelled | Mã cũ cho hủy mọi lịch booked, bao gồm lịch tương lai. |
| 2 | Hôm qua | Nhận 200 và cancelled, mong 409 và booked | Mã cũ chỉ xét trạng thái nên hủy cả buổi đã kết thúc. |
| 2 | Đúng phút bắt đầu | Nhận 200 và cancelled, mong 409 và booked | Khi giờ bắt đầu bằng giờ hiện tại, buổi họp đã bắt đầu. |
| 3 | Chọn buổi đã qua trong chuỗi ba tuần | Nhận ba cancelled, mong booked, cancelled, cancelled | Truy vấn cũ lấy từ ngày được chọn mà thiếu điều kiện so với giờ máy chủ. |

## Cách sửa và kiểm tra

Máy chủ lấy ngày và giờ địa phương từ cùng một thời điểm. Với dữ liệu YYYY-MM-DD và HH:MM, SQLite so sánh ngày trước, rồi so giờ nếu cùng ngày. Câu UPDATE chỉ đổi các dòng booked có thời điểm bắt đầu lớn hơn hiện tại. RETURNING trả về các ID thực sự đã đổi.

Khi chọn “Hủy các buổi còn lại”, phạm vi vẫn bắt đầu từ buổi được chọn và chỉ trong cùng chuỗi. Nếu chọn một buổi đã qua nhưng còn buổi tương lai, yêu cầu thành công và buổi đã qua giữ nguyên. Nếu lịch đang đặt không có buổi nào đủ điều kiện, máy chủ trả 409.

## Thử trên web ngày 31/12/2026, giờ Việt Nam

Đặt hai lịch Phòng Sen lúc 09:00–10:00, mở Lịch của tôi, bấm Hủy lịch và Xác nhận hủy trên từng thẻ.

| Lịch | HTTP | Sau khi tải lại |
|---|---|---|
| Tổng kết dự án · 30/12/2026 | 409 | Đã đặt |
| Kế hoạch đầu năm · 01/01/2027 | 200 | Đã hủy |

![Trước khi hủy](evidence/01-before.png)
![Máy chủ từ chối hủy lịch hôm qua](evidence/02-yesterday.png)
![Hủy thành công lịch ngày mai](evidence/03-tomorrow.png)
