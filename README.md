# S11 Bài 06 · Hủy lịch phòng họp

[Phân tích và ảnh kiểm tra](answers.md) · [Nhật ký AI và các commit](ai-log.md) · [Tiêu chí](docs/criteria.md) · [Bằng chứng](evidence/)

Dùng Node.js 22.13 trở lên. Bản nộp đã được kiểm tra với Node.js 24.15.0.

```sh
npm ci
npm test
npm run build
npm start
```

Mở http://localhost:5191 và chọn **Lịch của tôi**. Máy chủ dùng giờ địa phương để xét quyền hủy. Các test chạy với cơ sở dữ liệu tạm riêng.
