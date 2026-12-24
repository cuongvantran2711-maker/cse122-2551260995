# Bài 29 – Bảng dữ liệu sinh viên & Phân trang

## Mô tả

Giao diện **Bảng kết quả học tập** hiển thị danh sách sinh viên theo định dạng bảng chuẩn quản trị, huy hiệu trạng thái học tập và thanh phân trang đáp ứng trên **Bootstrap 6 (`6.0.0-alpha.2`)**.

## Đặc tả kỹ thuật

| Thành phần | Lớp / thuộc tính Bootstrap 6 | Chi tiết |
| --- | --- | --- |
| Nền trang & khung | `body.bg-1.py-7` → `main.container` → `.card.shadow-sm` → `.card-body.p-7` | Nền xám nhạt, thẻ nội dung giới hạn `max-width: 960px` |
| Thanh tiêu đề | `.d-flex.justify-content-between.align-items-center.flex-wrap.gap-3.mb-5` | Trái: `h4.fw-bold.mb-0` *“Bảng kết quả học tập”*; phải: `.badge.badge-lg.theme-primary` *“Học kỳ 2 - 2026”* |
| Bảng dữ liệu | `.table-responsive` → `table.table.table-striped.table-hover.align-middle` | Cuộn ngang khi màn hình hẹp, xen kẽ màu dòng, nổi dòng khi rê chuột |
| Đầu bảng | `<thead data-bs-theme="dark">` | 6 cột (`th[scope="col"]`): `#`, `Mã SV`, `Họ và tên`, `Lớp`, `Điểm TB`, `Trạng thái` |
| Dữ liệu | `tbody` (5 sinh viên) | Huy hiệu `.badge.theme-success` *“Đạt”* và `.badge.theme-warning` *“Thi lại”* |
| Phân trang | `nav[aria-label]` → `ul.pagination.justify-content-center.mb-0` | *Trước* (`.disabled`), trang `1` (`.active`, `aria-current="page"`), `2`, `3`, *Sau* |
| Tương tác JS | `<script type="module" src="js/script.js">` | Chuyển trạng thái `.active`, `aria-current="page"` và khóa/mở *Trước* / *Sau* |
| Responsive & Dark Mode | `css/style.css` | Biến CSS `:root`, `@media (max-width: 576px)`, `@media (prefers-color-scheme: dark)`, `@media (prefers-reduced-motion: reduce)` |

### Dữ liệu hiển thị

| # | Mã SV | Họ và tên | Lớp | Điểm TB | Trạng thái |
| --- | --- | --- | --- | --- | --- |
| 1 | 2251172001 | Nguyễn Văn An | 64KTPM1 | 8.6 | Đạt |
| 2 | 2251172002 | Trần Thị Bình | 64KTPM1 | 7.9 | Đạt |
| 3 | 2251172003 | Lê Hoàng Cường | 64KTPM2 | 6.5 | Đạt |
| 4 | 2251172004 | Phạm Minh Dũng | 64KTPM2 | 4.2 | Thi lại |
| 5 | 2251172005 | Hoàng Thu Hà | 64CNTT1 | 9.1 | Đạt |

## Yêu cầu & Cài đặt

- Trình duyệt hiện đại hỗ trợ ES Modules (Chrome, Edge, Firefox, Safari bản mới).
- Kết nối Internet để nạp Bootstrap 6 (`6.0.0-alpha.2`) từ CDN `cdn.jsdelivr.net`.

```bash
git clone https://github.com/cuongvantran2711-maker/cse122-2551260995.git
cd cse122-2551260995/ex29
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

Hoặc mở trực tiếp tệp `ex29/index.html` trên trình duyệt (khuyến nghị chạy qua HTTP server để ES module hoạt động ổn định).

## Đoạn mã minh họa

```html
<div class="table-responsive">
  <table class="table table-striped table-hover align-middle">
    <thead data-bs-theme="dark">
      <tr>
        <th scope="col">#</th>
        <th scope="col">Mã SV</th>
        <th scope="col">Họ và tên</th>
        <th scope="col">Lớp</th>
        <th scope="col">Điểm TB</th>
        <th scope="col">Trạng thái</th>
      </tr>
    </thead>
    <tbody>...</tbody>
  </table>
</div>
```

## Cấu trúc thư mục

```text
ex29/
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

![Bảng kết quả học tập trên máy tính](screenshots/desktop.png)

### Điện thoại / màn hình hẹp (520px)

![Bảng kết quả học tập trên điện thoại](screenshots/mobile.png)

## Kiểm thử

- Kiểm tra hiển thị ở kích thước `1280×720` (máy tính) và `520×640` (màn hình hẹp) bằng Microsoft Edge headless.
- Đảm bảo `.table-responsive` tạo thanh cuộn ngang khi màn hình hẹp hơn `580px`, không làm vỡ bố cục thẻ.
- Kiểm tra tương tác phân trang: bấm trang `1`, `2`, `3`, *Trước*, *Sau* cập nhật đúng `.active`, `.disabled`, `aria-current="page"` và `aria-live="polite"`.
- Kiểm tra đầy đủ thuộc tính trợ năng: `scope="col"`, `scope="row"`, `aria-label`, `aria-labelledby`, `:focus-visible`.

## Giấy phép

Phát hành theo giấy phép **MIT** phục vụ học tập môn CSE122.

## Tác giả

- Họ và tên: Trần Văn Cương
- Mã sinh viên: 2551260995
- Môn học: CSE122 — Phát triển ứng dụng Web cơ bản
- GitHub: https://github.com/cuongvantran2711-maker/cse122-2551260995
