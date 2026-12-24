# Bài 30 – Bảng điều khiển quản trị Admin Dashboard

## Mô tả

Giao diện **Bảng điều khiển quản trị — CSE.TLU Admin** toàn màn hình gồm thanh bên tối màu (Sidebar), thanh tiêu đề hành động, 4 thẻ chỉ số thống kê (KPI Cards) kèm thanh tiến độ và khối danh sách tiến độ theo chương sử dụng **Bootstrap 6 (`6.0.0-alpha.2`)**.

## Đặc tả kỹ thuật

| Khu vực | Lớp / thuộc tính Bootstrap 6 | Chi tiết |
| --- | --- | --- |
| Khung toàn màn hình | `body.bg-1` → `.container-fluid.px-0` → `.row.g-0.min-vh-100` | Trải rộng 100%, cao tối thiểu `100vh`, không khe hở giữa sidebar và nội dung |
| Thanh bên trái | `aside.sidebar.bg-inverse.fg-white.p-5` | Rộng `230px` trên desktop (`width: 100%` dưới `768px`), tiêu đề *`CSE.TLU Admin`* |
| Menu dọc | `ul.nav.flex-column.gap-1.mt-5` → `a.nav-link.w-100.justify-content-start` | *Tổng quan* active (`.active.bg-primary.fg-white.rounded`, `aria-current="page"`), các mục còn lại `.fg-white.fg-opacity-50` |
| Nội dung chính | `main.col.p-7` | Co giãn chiếm phần chiều ngang còn lại |
| Thanh tiêu đề | `.d-flex.justify-content-between.align-items-center.flex-wrap.gap-3.mb-7` | Trái: `h3.fw-bold.mb-0` *“Bảng điều khiển học phần Web”*; phải: `button.btn-solid.theme-primary.btn-sm` *“+ Thêm bài tập”* |
| 4 thẻ KPI | `.row.g-5.mb-7` → `4 × .md:col-3` → `.card.shadow-sm.border-0.h-100` | Sinh viên (`128`, `80%`), Đã nộp (`96`, `75%`), Chưa nộp (`32`, `25%`), Điểm TB (`7.8`, `78%`), thanh `.progress` cao `6px` |
| Tiến độ theo chương | `.card.shadow-sm.border-0` → `.card-header.bg-white.fw-bold` → `ul.list-group.list-group-flush` | 4 dòng với huy hiệu `.badge.theme-success`, `.theme-primary`, `.theme-info`, `.theme-warning` |
| Tương tác JS | `<script type="module" src="js/script.js">` | Chuyển mục active trên sidebar và mở hộp thoại `<dialog>` khi bấm *“+ Thêm bài tập”* |
| Responsive & Dark Mode | `css/style.css` | Biến CSS `:root`, `@media (max-width: 767.98px)`, `@media (max-width: 576px)`, `@media (prefers-color-scheme: dark)`, `@media (prefers-reduced-motion: reduce)` |

## Yêu cầu & Cài đặt

- Trình duyệt hiện đại hỗ trợ ES Modules và thẻ HTML `<dialog>` (Chrome, Edge, Firefox, Safari bản mới).
- Kết nối Internet để nạp Bootstrap 6 (`6.0.0-alpha.2`) từ CDN `cdn.jsdelivr.net`.

```bash
git clone https://github.com/cuongvantran2711-maker/cse122-2551260995.git
cd cse122-2551260995/ex30
```

## Cách chạy

```bash
# Cách 1: chạy bằng Python HTTP server (không cần cài thêm gói)
python -m http.server 8000
# Mở http://localhost:8000
```

```bash
# Cách 2: dùng script trong package.json (cần Node.js)
npm start
```

Hoặc mở trực tiếp tệp `ex30/index.html` trên trình duyệt (khuyến nghị chạy qua HTTP server để ES module hoạt động ổn định).

## Đoạn mã minh họa

```css
:root {
  --sidebar-width: 230px;
  --progress-bar-height: 6px;
}

.sidebar {
  width: var(--sidebar-width);
  flex-shrink: 0;
}

.progress {
  --bs-progress-height: var(--progress-bar-height);
}
```

## Cấu trúc thư mục

```text
ex30/
├── .gitignore
├── README.md
├── index.html
├── package.json
├── css/
│   └── style.css
├── js/
│   └── script.js
└── screenshots/
    ├── desktop.png
    └── mobile.png
```

## Ảnh chụp giao diện

### Máy tính (1280px)

![Admin Dashboard trên máy tính](screenshots/desktop.png)

### Điện thoại / màn hình hẹp (520px)

![Admin Dashboard trên điện thoại](screenshots/mobile.png)

## Kiểm thử

- Kiểm tra giao diện ở kích thước `1280×720` (máy tính) và `520×1040` (màn hình hẹp) bằng Microsoft Edge headless.
- Đảm bảo trên desktop (`≥ 768px`): sidebar cố định `230px` dính sát nội dung chính, 4 thẻ KPI nằm trên cùng 1 hàng, thanh tiến độ cao `6px`.
- Đảm bảo trên mobile (`< 768px`): sidebar tự động chiếm `100%` chiều ngang xếp trên cùng, các thẻ KPI xếp dọc gọn gàng không tràn ngang.
- Kiểm tra tương tác: bấm các mục sidebar chuyển trạng thái active và `aria-current="page"`; bấm *“+ Thêm bài tập”* mở hộp thoại `<dialog aria-labelledby="addAssignmentTitle">` và có thể đóng bằng nút đóng, nút Hủy, nhấn Esc hoặc bấm ra ngoài nền mờ.

## Giấy phép

Phát hành theo giấy phép **MIT** phục vụ học tập môn CSE122.

## Tác giả

- Họ và tên: Trần Văn Cương
- Mã sinh viên: 2551260995
- Môn học: CSE122 — Phát triển ứng dụng Web cơ bản
- GitHub: https://github.com/cuongvantran2711-maker/cse122-2551260995
