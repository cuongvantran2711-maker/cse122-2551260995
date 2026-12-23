# Bài 26 – Form đăng ký CLB Lập trình Web với Bootstrap

## Mô tả

Biểu mẫu **Đăng ký Câu lạc bộ Lập trình Web** xây dựng bằng **Bootstrap 6 (`6.0.0-alpha.2`)** nạp qua CDN và xử lý gửi biểu mẫu bằng JavaScript thuần. Trang sử dụng bố cục Card có header màu xanh lá, lưới biểu mẫu `form.row.g-5` + `md:col-6`, cấu trúc `.form-field`, điều khiển `<select class="form-control">`, radio `.radio`, checkbox `.check` và hộp thông báo `.alert.theme-success`.

## Đặc tả kỹ thuật

- Khung biểu mẫu: `.card.club-card.shadow-sm.mx-auto` với `.club-card { max-width: 720px; }` trong `css/style.css`.
- Kiểm tra hợp lệ: thuộc tính `data-bs-validate` (`:user-invalid`) trên `<form id="frmClb">`, kết hợp `checkValidity()` và `reportValidity()` trong `js/script.js`.
- Khi bấm **Đăng ký ngay** với dữ liệu hợp lệ:
  - Chặn tải lại trang (`e.preventDefault()`).
  - Hiển thị thông báo trong `#ketQua` (bỏ lớp `d-none`) theo mẫu: `Đăng ký thành công: Họ tên (Mã SV - Lớp) | Kỹ năng: …`
- Khi bấm **Nhập lại** (`type="reset"`): ẩn lại hộp thông báo `#ketQua`.
- Không sử dụng ảnh ngoài.

## Cài đặt & Cách chạy

Cần kết nối Internet để nạp Bootstrap 6 từ CDN `cdn.jsdelivr.net`.

```bash
# Cách 1: chạy qua Python HTTP server
cd ex26
python -m http.server 8000
# Mở http://localhost:8000
```

```bash
# Cách 2: dùng script trong package.json (cần Node.js)
cd ex26
npm start
```

Hoặc mở trực tiếp `ex26/index.html` bằng trình duyệt hiện đại.

## Cấu trúc thư mục

```text
ex26/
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

![Form đăng ký CLB Lập trình Web trên máy tính](screenshots/desktop.png)

### Điện thoại / màn hình hẹp (< 768px)

![Form đăng ký CLB Lập trình Web trên màn hình hẹp](screenshots/mobile.png)

## Kiểm thử

- Kiểm tra giao diện trên Microsoft Edge headless ở 1280px (lưới 2 cột cân đối, radio nằm ngang) và 520px (các ô nhập xếp dọc 1 cột gọn gàng).
- Kiểm tra mã JavaScript xử lý sự kiện `submit` và `reset` bằng hàm đặt tên rõ ràng, cập nhật `textContent` an toàn và có `aria-live="polite"`.

## Tác giả

- Họ và tên: Trần Văn Cương
- Mã sinh viên: 2551260995
- Môn học: CSE122
- GitHub: https://github.com/cuongvantran2711-maker/cse122-2551260995
