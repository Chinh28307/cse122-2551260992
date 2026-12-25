# Bài 12 — In lịch tờ theo Ngày – Tháng – Năm

Ứng dụng mô phỏng tờ lịch bloc truyền thống, tự động hiển thị ngày hiện tại cùng lời chào theo khung giờ máy tính và cho phép tra cứu thứ trong tuần của bất kỳ ngày dương lịch nào từ năm 1 đến năm 9999.

- **Sinh viên:** Vũ Ngọc Chinh
- **Lớp:** 67TTNT1
- **MSSV:** 2551260992
- **Trường:** Trường Đại học Thủy Lợi
- **Công nghệ:** HTML5, CSS3, JavaScript (`Date`, `Intl.DateTimeFormat`)

## Cài đặt và chạy thử

```bash
git clone [https://github.com/Chinh28307/cse122-2551260992.git](https://github.com/Chinh28307/cse122-2551260992.git)
cd cse122-2551260992/ex12
```

Mở thư mục `ex12` bằng VS Code và chạy `index.html` với **Live Server**.

## Tính năng chính

- Hiển thị mặc định ngày hiện tại và lời chào động (`Chào buổi sáng!`, `Chào buổi chiều!`, `Chào buổi tối!`).
- Xác định thứ trong tuần chính xác bằng `Intl.DateTimeFormat('vi-VN', { weekday: 'long' })` (hỗ trợ cả năm 1–99 qua `setFullYear`).
- Kiểm tra dữ liệu hợp lệ, phân biệt năm nhuận và thông báo lỗi bằng `role="alert"`, `aria-invalid`, `aria-describedby`.
- Bố cục responsive, hỗ trợ `prefers-color-scheme: dark` và `prefers-reduced-motion: reduce`.
- Sử dụng font `"Times New Roman", Times, serif` đảm bảo đầy đủ dấu tiếng Việt và chữ số thẳng hàng.

## Ca kiểm thử

| Đầu vào | Kết quả mong đợi |
| --- | --- |
| `24 / 12 / 2026` | `Thứ Năm` |
| `29 / 2 / 2024` | `Thứ Năm` (năm nhuận hợp lệ) |
| `29 / 2 / 2025` | Báo lỗi năm 2025 không phải năm nhuận |

## Ảnh minh họa

- Giao diện máy tính: `images/demo-desktop.png`
- Chế độ tối: `images/demo-dark.png`
- Trạng thái báo lỗi: `images/demo-error.png`
- Giao diện điện thoại (`375px`): `images/demo-mobile.png`