# Bài 16 — Ứng dụng Quản lý danh sách việc cần làm (To-do List)

## 1. Giới thiệu

Ứng dụng **Danh sách việc cần làm (To-do List)** được xây dựng bằng **HTML5, CSS3 và JavaScript thuần**, không sử dụng ảnh ngoài, quản lý toàn bộ công việc qua mảng trạng thái trong bộ nhớ (`tasks`) kèm 3 mục mẫu ban đầu (*Đọc chương HTML5 cơ bản* đã hoàn thành, *Làm bài tập CSS Grid* và *Quay video OBS nộp bài* chưa hoàn thành).

- **Khung ứng dụng (`<article class="ung-dung">`):** Rộng `600px`, nền `#FFFFFF`, bo góc `12px`, `overflow: hidden`, đổ bóng `0 14px 34px rgba(0, 0, 0, 0.1)`.
- **Phần đầu (`<header>`):** Nền tím đậm `#6d28d9`, chữ trắng `#FFFFFF`, `padding: 18px 24px`, tiêu đề *"Danh sách việc cần làm"* và mô tả phụ.
- **Thanh nhập liệu (`<form class="thanh-nhap">`):** Ô `<input>` chiếm không gian còn lại (`flex: 1`) và nút **Thêm** nền `#6d28d9`; hỗ trợ cả bấm nút và phím `Enter`, tự xoá trắng ô nhập sau khi thêm thành công, đồng thời chặn chuỗi rỗng hoặc vượt quá `120` ký tự kèm thông báo `role="alert"`.
- **Danh sách công việc (`<ul>`):** Mỗi dòng `<li>` có viền dưới `1px dashed #ede9fe`, gồm ô vuông bo góc `.o-kiem`, tên công việc `.ten-viec` và nút **Xoá** (`.nut-xoa`: nền `#fde2e2`, chữ `#b91c1c`, bo góc `6px`, `padding: 5px 12px`). Bấm vào dòng hoặc `.o-kiem` sẽ bật/tắt lớp `.done` (ô vuông tô `#6d28d9`, chữ gạch ngang `line-through` màu `#9ca3af` theo đúng đặc tả đề bài).
- **Chân danh sách (`.chan-trang`):** Tự động cập nhật thống kê *"Còn X việc chưa hoàn thành"* sau mỗi thao tác thêm, xoá hoặc đánh dấu.
- **Tổ chức mã & bảo mật DOM:** Toàn bộ JavaScript đặt trong `js/script.js` theo đúng quy chuẩn nộp bài Bài 16 (nạp bằng `defer`, tách hàm thuần hỗ trợ kiểm thử Node.js và hàm `initTodoApp()` / `initTodoForm()` / `initTodoList()` có kiểm tra `null`); dựng DOM bằng `document.createElement` + `textContent` (không dùng `innerHTML` với dữ liệu người dùng); dùng ID tăng dần `max(id) + 1` và hỗ trợ `skip-link`, `role="checkbox"`, `focus-visible`, `noscript`, `prefers-reduced-motion: reduce`. *(Ứng dụng lưu trạng thái trong bộ nhớ RAM theo đúng đặc tả đề bài, khi tải lại trang sẽ khôi phục 3 công việc mẫu ban đầu.)*

## 2. Cấu trúc thư mục

```text
ex16/
├── index.html
├── package.json
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
├── tests/
│   └── todo.test.js
└── docs/
    └── screenshots/
        ├── demo-desktop.png
        ├── demo-interaction.png
        └── demo-mobile.png
```
> **Ghi chú cấu trúc:** Các mục `tests/`, `package.json` và `docs/screenshots/` là phần bổ sung ngoài khung nộp bài tối thiểu (`index.html`, `css/style.css`, `js/script.js`), phục vụ kiểm thử tự động, script chạy cục bộ và lưu ảnh chụp minh họa.

## 3. Cài đặt

```bash
git clone https://github.com/Chinh28307/cse122-2551260992.git
cd cse122-2551260992/ex16
```

## 4. Cách chạy & kiểm thử

### Cách chạy

- **Cách 1 (Live Server):** Mở thư mục `ex16` bằng VS Code, chuột phải `index.html` → chọn **Open with Live Server**.
- **Cách 2 (`npm`):** Chạy lệnh sau tại thư mục `ex16/` (cần có Node.js):

```bash
npm run serve
```

### Kiểm thử tự động logic danh sách công việc

```bash
npm test
```

*(Chạy `15` nhóm kiểm thử bằng Node.js cho chuẩn hóa tiêu đề, sinh ID không trùng, thêm/chặn chuỗi rỗng và quá độ dài, bật/tắt trạng thái, xoá phần tử và đếm việc chưa hoàn thành.)*

### Danh sách kiểm thử giao diện

1. **Thông số thiết kế:** Mở DevTools (`F12`) → **Computed**, xác nhận `.ung-dung` rộng `600px`, nền `#FFFFFF`, bo góc `12px`; `<header>` nền `#6d28d9`, chữ `#FFFFFF`, `padding: 18px 24px`; `li` có viền dưới `1px dashed #ede9fe`; `.nut-xoa` nền `#fde2e2`, chữ `#b91c1c`, bo góc `6px`, `padding: 5px 12px`.
2. **Trạng thái mặc định:** Xác nhận hiển thị 3 việc mẫu (1 việc đã gạch ngang màu `#9ca3af` với ô `.o-kiem` tô `#6d28d9`, 2 việc chưa xong) và chân trang ghi *"Còn 2 việc chưa hoàn thành"*.
3. **Thêm việc & kiểm tra đầu vào:** Gõ `"Hoàn thành bài tập Lập trình Web"` rồi nhấn `Enter` → thêm dòng mới, ô nhập xoá trắng, bộ đếm tăng thành *"Còn 3 việc chưa hoàn thành"*. Thử nhấn **Thêm** khi ô trống → hiện thông báo lỗi, không thêm dòng rỗng.
4. **Bật/tắt hoàn thành & xoá:** Bấm vào tên việc hoặc ô `.o-kiem` → trạng thái `.done` đổi ngay và bộ đếm giảm/tăng chính xác. Bấm **Xoá** → chỉ xoá đúng dòng đó (không kích hoạt đổi trạng thái). Xoá hết danh sách → hiện thông báo trống và *"Còn 0 việc chưa hoàn thành"*.
5. **Responsive (`375 × 812`) & Console:** Bật Device Toolbar kiểm tra không tràn ngang; **Network** không tải ảnh ngoài và **Console** sạch lỗi.

## 5. Ảnh chụp màn hình

### Giao diện mặc định (Desktop)

![Giao diện mặc định Bài 16](docs/screenshots/demo-desktop.png)

### Trạng thái thêm mới và đánh dấu hoàn thành

![Giao diện tương tác Bài 16](docs/screenshots/demo-interaction.png)

### Giao diện di động (375px)

![Giao diện di động Bài 16](docs/screenshots/demo-mobile.png)

## 6. Thông tin tác giả

- **Họ tên:** Vũ Ngọc Chinh
- **Lớp:** 67TTNT1
- **MSSV:** 2551260992
- **Trường:** Trường Đại học Thủy Lợi
- **GitHub:** https://github.com/Chinh28307
- **Repository:** https://github.com/Chinh28307/cse122-2551260992