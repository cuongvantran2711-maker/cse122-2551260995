# Bài 24 – Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)

## Mô tả

Trang hiển thị bảng giá khoá học gồm 3 gói dịch vụ (**Starter**, **Pro**, **Team**) sử dụng **HTML5** và **CSS3 thuần** (không nạp Bootstrap). Bố cục dùng CSS Grid 3 cột `repeat(3, 1fr)`, làm nổi bật gói **Pro** ở giữa bằng viền tím chàm `#4f46e5`, nâng thẻ bằng `transform: translateY(-10px)` và đổ bóng `rgba(79, 70, 229, 0.22)`.

## Đặc tả kỹ thuật

| Gói | Nhãn | Giá | Quyền lợi chính | Nút |
| --- | --- | --- | --- | --- |
| Starter | CƠ BẢN | `0 đ` | 12 bài HTML/CSS, Video hướng dẫn, Hỗ trợ qua email | Bắt đầu |
| Pro (`.plan.hot`) | PHỔ BIẾN NHẤT | `499 k/tháng` | 30 bài HTML/CSS/JS, Bootstrap 6, Chấm bài + phản hồi, Hỗ trợ 1-1 | Đăng ký ngay |
| Team | NÂNG CAO | `1.2 tr/tháng` | Mọi quyền lợi gói Pro, Dự án nhóm, Mentor riêng | Liên hệ |

- Ba thẻ có chiều cao bằng nhau; danh sách quyền lợi dùng `flex: 1` để nút bấm của cả 3 thẻ thẳng hàng ở đáy.
- Trên màn hình `≤ 768px`, lưới chuyển sang 1 cột và bỏ `translateY(-10px)` ở gói Pro.
- Hỗ trợ biến CSS `:root`, chế độ tối theo hệ thống (`prefers-color-scheme: dark`), vòng sáng bàn phím `:focus-visible` và giảm chuyển động (`prefers-reduced-motion`).

## Cài đặt & Cách chạy

Không cần cài đặt thư viện ngoài. Chạy trực tiếp bằng một trong các cách sau:

```bash
# Cách 1: mở bằng Python HTTP server
cd ex24
python -m http.server 8000
# Mở http://localhost:8000
```

```bash
# Cách 2: dùng script trong package.json (cần Node.js)
cd ex24
npm start
```

Hoặc mở trực tiếp tệp `ex24/index.html` bằng trình duyệt.

## Cấu trúc thư mục

```text
ex24/
├── .gitignore
├── README.md
├── index.html
├── package.json
├── css/
│   └── style.css
└── screenshots/
    ├── desktop.png
    └── mobile.png
```

## Ảnh chụp giao diện

### Máy tính (1280px)

![Bảng giá 3 gói trên máy tính](screenshots/desktop.png)

### Điện thoại / màn hình hẹp (≤ 768px)

![Bảng giá 1 cột trên màn hình hẹp](screenshots/mobile.png)

## Kiểm thử

- Kiểm tra hiển thị trên Microsoft Edge headless ở độ phân giải 1280 × 720 (3 cột, gói Pro nổi bật và thẳng hàng nút) và 520px (1 cột, không tràn ngang, bỏ `translateY`).
- Đối chiếu đầy đủ nội dung văn bản, màu sắc `#4f46e5`, bóng `rgba(79, 70, 229, 0.22)` và mục `Bootstrap 6` theo đề bài cập nhật ngày 10/12/2026.

## Tác giả

- Họ và tên: Trần Văn Cương
- Mã sinh viên: 2551260995
- Môn học: CSE122
- GitHub: https://github.com/cuongvantran2711-maker/cse122-2551260995
