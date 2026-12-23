# Bài 25 – Trang du lịch với Navbar & Grid

## Mô tả

Trang chủ **CSE.TLU Travel** giới thiệu 3 điểm đến nổi bật tại Việt Nam bằng **Bootstrap 6 (`6.0.0-alpha.2`)** nạp qua CDN (`type="module"` cho JS). Trang kết hợp thanh điều hướng đáp ứng **Navbar + Drawer**, khối **Hero Banner**, lưới 12 cột (`row g-7` + `md:col-4`) và các thẻ Card đồng chiều cao.

## Đặc tả kỹ thuật

| Thành phần | Lớp Bootstrap 6 | Vai trò |
| --- | --- | --- |
| Thanh điều hướng | `navbar lg:navbar-expand bg-primary` + `data-bs-theme="dark"` | Nền xanh chữ trắng, mở rộng ngang từ `≥ 1024px`, thu gọn vào `<dialog class="drawer drawer-end">` |
| Hero Banner | `p-7 mb-7 bg-white rounded-5 shadow-sm` | Tiêu đề `fs-3xl fw-bold` và mô tả ngắn |
| Lưới 3 địa danh | `row g-7` + `md:col-4` | 3 cột bằng nhau từ `≥ 768px`, xếp dọc 1 cột trên màn hình nhỏ |
| Thẻ điểm đến | `card h-100 shadow-sm` | Ảnh `.card-img-top` cao `180px` (`object-fit: cover`), nút `btn-outline theme-primary btn-sm align-self-start` |
| Chân trang | `bg-black fg-white text-center py-5 mt-7` | Bản quyền `© 2026 CSE.TLU - Bootstrap 6` |

Tài nguyên ảnh địa phương:
- `images/1-vinh-ha-long.jpg` (`326 × 312`) — Vịnh Hạ Long
- `images/3-thac-ban-gioc.jpg` (`547 × 365`) — Thác Bản Giốc
- `images/4-fansipan.jpg` (`678 × 452`) — Đỉnh Fansipan

## Cài đặt & Cách chạy

Cần kết nối Internet để nạp Bootstrap 6 từ CDN `cdn.jsdelivr.net`.

```bash
# Cách 1: chạy qua Python HTTP server
cd ex25
python -m http.server 8000
# Mở http://localhost:8000
```

```bash
# Cách 2: dùng script trong package.json (cần Node.js)
cd ex25
npm start
```

Hoặc mở trực tiếp `ex25/index.html` bằng trình duyệt hiện đại hỗ trợ ES modules.

## Cấu trúc thư mục

```text
ex25/
├── .gitignore
├── README.md
├── index.html
├── package.json
├── css/
│   └── style.css
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 3-thac-ban-gioc.jpg
│   └── 4-fansipan.jpg
└── screenshots/
    ├── desktop.png
    └── mobile.png
```

## Ảnh chụp giao diện

### Máy tính (1280px)

![Trang du lịch CSE.TLU Travel trên máy tính](screenshots/desktop.png)

### Điện thoại / màn hình hẹp (< 768px)

![Trang du lịch CSE.TLU Travel trên màn hình hẹp](screenshots/mobile.png)

## Kiểm thử

- Kiểm tra trên Microsoft Edge headless ở 1280px (navbar ngang, 3 cột bằng chiều cao, ảnh đúng tỉ lệ `object-fit: cover`) và 520px (nút hamburger mở drawer, 3 thẻ xếp dọc 1 cột, không tràn ngang).
- Đã kiểm tra kích thước gốc (`width`/`height`) và đường dẫn tương đối của cả 3 ảnh.

## Tác giả

- Họ và tên: Trần Văn Cương
- Mã sinh viên: 2551260995
- Môn học: CSE122
- GitHub: https://github.com/cuongvantran2711-maker/cse122-2551260995
