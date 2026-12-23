# Bài 28 – Trình chiếu ảnh Carousel & Tabs

## Mô tả

Trang **Khám phá điểm đến** kết hợp trình chiếu ảnh **Carousel** (CSS `scroll-snap` của Bootstrap 6) và thanh chuyển đổi nội dung **Nav Pills / Tabs** sử dụng **Bootstrap 6 (`6.0.0-alpha.2`)** nạp qua CDN.

## Đặc tả kỹ thuật

| Thành phần | Lớp Bootstrap 6 | Chi tiết |
| --- | --- | --- |
| Khung nội dung | `.container` | Giới hạn `max-width: 900px` trong `css/style.css` |
| Carousel | `div#trinh.carousel.carousel-overlay.slide.rounded.overflow-hidden.shadow` | Tự động chạy (`data-bs-autoplay="true"`), ảnh `height: 360px` (`object-fit: cover`), chú thích nền đen mờ 50% |
| Điều khiển phủ | `.carousel-overlay-controls` | Gồm nút lùi (`carousel-icon-prev`), `.carousel-indicators` (3 nút), nút tiến (`carousel-icon-next`) |
| Nav Pills | `div.d-flex.justify-content-center.mt-9` > `ul.nav.nav-pills` | 3 nút `data-bs-toggle="tab"`: **Giới thiệu** (`#t1`), **Lịch trình** (`#t2`), **Chi phí** (`#t3`) |
| Nội dung Tab | `div.tab-content.bg-body.border.p-7.mt-5.rounded.shadow-sm` | `#t1` có `.show.active`, hiệu ứng mờ dần mặc định của Bootstrap 6 |

Tài nguyên ảnh địa phương:
- `images/1-vinh-ha-long.jpg` (`326 × 312`) — Vịnh Hạ Long
- `images/2-son-doong.jpg` (`700 × 438`) — Hang Sơn Đoòng
- `images/3-thac-ban-gioc.jpg` (`547 × 365`) — Thác Bản Giốc

## Cài đặt & Cách chạy

Cần kết nối Internet để nạp Bootstrap 6 từ CDN `cdn.jsdelivr.net`.

```bash
# Cách 1: chạy qua Python HTTP server
cd ex28
python -m http.server 8000
# Mở http://localhost:8000
```

```bash
# Cách 2: dùng script trong package.json (cần Node.js)
cd ex28
npm start
```

Hoặc mở trực tiếp `ex28/index.html` bằng trình duyệt hiện đại hỗ trợ ES modules.

## Cấu trúc thư mục

```text
ex28/
├── .gitignore
├── README.md
├── index.html
├── package.json
├── css/
│   └── style.css
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   └── 3-thac-ban-gioc.jpg
└── screenshots/
    ├── desktop.png
    └── mobile.png
```

## Ảnh chụp giao diện

### Máy tính (1280px)

![Carousel và Nav Pills trên máy tính](screenshots/desktop.png)

### Điện thoại / màn hình hẹp (≤ 576px)

![Carousel và Nav Pills trên màn hình hẹp](screenshots/mobile.png)

## Kiểm thử

- Kiểm tra giao diện trên Microsoft Edge headless ở 1280px và 520px: hộp chú thích nằm rõ trên thanh điều khiển, không che nút lùi/tiến hoặc dấu chấm chỉ mục, 3 tab căn giữa dưới Carousel.
- Đảm bảo đầy đủ thuộc tính ARIA (`role="tablist"`, `role="tab"`, `role="tabpanel"`, `aria-controls`, `aria-selected`, `aria-labelledby`).

## Tác giả

- Họ và tên: Trần Văn Cương
- Mã sinh viên: 2551260995
- Môn học: CSE122
- GitHub: https://github.com/cuongvantran2711-maker/cse122-2551260995
