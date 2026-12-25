# Bài 30 — Bảng điều khiển quản trị Admin Dashboard (CSE.TLU Admin)

Giao diện bảng điều khiển quản trị học phần Web sử dụng **Bootstrap `6.0.0-alpha.2`**, gồm Sidebar cố định `230px`, 4 thẻ chỉ số KPI kèm thanh tiến độ `6px` và danh sách phẳng tiến độ theo chương[cite: 5, 6, 7, 8].

- **Sinh viên:** Vũ Ngọc Chinh
- **Lớp:** 67TTNT1
- **MSSV:** 2551260992
- **Trường:** Trường Đại học Thủy Lợi
- **Công nghệ:** HTML5, CSS3, Bootstrap `6.0.0-alpha.2`, JavaScript ES Module

## Cài đặt và chạy thử

```bash
git clone [https://github.com/Chinh28307/cse122-2551260992.git](https://github.com/Chinh28307/cse122-2551260992.git)
cd cse122-2551260992/ex30
```

Mở thư mục `ex30` bằng VS Code và chạy `index.html` qua **Live Server**.

## Cấu trúc giao diện

- **Khung toàn màn hình:** `.container-fluid.px-0 > .row.g-0.min-vh-100`[cite: 6, 8].
- **Sidebar (`230px`):** `aside.sidebar.bg-inverse.fg-white.p-5` với tiêu đề `CSE.TLU Admin` và menu dọc `Tổng quan`, `Sinh viên`, `Bài tập`, `Báo cáo`[cite: 6].
- **4 thẻ chỉ số:** Sinh viên (`128` – `80%`), Đã nộp (`96` – `75%`), Chưa nộp (`32` – `25%`), Điểm TB (`7.8` – `78%`) với `.progress { --bs-progress-height: 6px; }`[cite: 7, 8].
- **Tiến độ theo chương:** `ul.list-group.list-group-flush` gồm 4 chương và `.badge.theme-*`[cite: 7].
- **Tương tác bổ sung (`js/main.js`):** Chuyển mục active trên sidebar (cập nhật `aria-current="page"`) và thêm mục mới qua `<dialog>` gốc khi bấm `+ Thêm bài tập`.
- **Responsive & truy cập:** Tự xếp dọc menu dưới `768px`, hỗ trợ `focus-visible`, `prefers-color-scheme: dark` và `prefers-reduced-motion: reduce`.

## Ảnh minh họa

- Giao diện máy tính: `images/demo-desktop.png`
- Chế độ tối: `images/demo-dark.png`
- Giao diện điện thoại (`375px`): `images/demo-mobile.png`