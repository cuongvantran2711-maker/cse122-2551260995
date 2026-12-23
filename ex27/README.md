# Bài 27 – Trang sản phẩm du lịch với Card, Modal & Accordion

## Mô tả

Trang **Danh lam thắng cảnh** kết hợp 3 thành phần tương tác của **Bootstrap 6 (`6.0.0-alpha.2`)**: **Card** trong lưới đáp ứng, **Dialog** (`<dialog>` gốc của trình duyệt thay thế `.modal`) và **Accordion** xây dựng trên `<details>`/`<summary>`.

## Đặc tả kỹ thuật

| Thành phần | Kỹ thuật Bootstrap 6 | Chi tiết |
| --- | --- | --- |
| Lưới thẻ | `row g-7` + `sm:col-6 lg:col-4` | 1 cột trên điện thoại, 2 cột từ `576px`, 3 cột từ `1024px` |
| Thẻ địa danh | `card h-100 shadow-sm` | Ảnh `.card-img-top` cao `175px` (`object-fit: cover`), nút `btn-solid theme-danger mt-auto w-100` |
| Hộp thoại chi tiết | `<dialog class="dialog" id="md">` | Lắng nghe `show.bs.dialog` trong `<script type="module">`, đọc `data-title` và `data-info` từ `event.relatedTarget` |
| Câu hỏi thường gặp | `div.accordion.theme-primary#ac` | Hai mục `<details class="accordion-item" name="ac">` kèm `svg.accordion-icon`, mục đầu mở sẵn (`open`) |

Tài nguyên ảnh địa phương:
- `images/2-son-doong.jpg` (`700 × 438`) — Hang Sơn Đoòng
- `images/5-mekong.jpg` (`700 × 438`) — Đồng bằng sông Cửu Long
- `images/6-phong-nha.jpg` (`617 × 324`) — Động Phong Nha

## Cài đặt & Cách chạy

Cần kết nối Internet để nạp Bootstrap 6 từ CDN `cdn.jsdelivr.net`.

```bash
# Cách 1: chạy qua Python HTTP server
cd ex27
python -m http.server 8000
# Mở http://localhost:8000
```

```bash
# Cách 2: dùng script trong package.json (cần Node.js)
cd ex27
npm start
```

Hoặc mở trực tiếp `ex27/index.html` bằng trình duyệt hiện đại hỗ trợ ES modules và thẻ `<dialog>`.

## Cấu trúc thư mục

```text
ex27/
├── .gitignore
├── README.md
├── index.html
├── package.json
├── css/
│   └── style.css
├── images/
│   ├── 2-son-doong.jpg
│   ├── 5-mekong.jpg
│   └── 6-phong-nha.jpg
└── screenshots/
    ├── desktop.png
    └── mobile.png
```

## Ảnh chụp giao diện

### Máy tính (1280px)

![Trang Danh lam thắng cảnh trên máy tính](screenshots/desktop.png)

### Điện thoại / màn hình hẹp (< 576px)

![Trang Danh lam thắng cảnh trên màn hình hẹp](screenshots/mobile.png)

## Kiểm thử

- Kiểm tra giao diện trên Microsoft Edge headless ở 1280px (3 cột đều, nút **Chi tiết** thẳng hàng, Accordion mở sẵn mục **Kinh nghiệm du lịch**) và 520px (1 cột gọn gàng, không tràn ngang).
- Kiểm tra sự kiện `show.bs.dialog` cập nhật đúng `#mdTitle` và `#mdBody` bằng `textContent`.

## Tác giả

- Họ và tên: Trần Văn Cương
- Mã sinh viên: 2551260995
- Môn học: CSE122
- GitHub: https://github.com/cuongvantran2711-maker/cse122-2551260995
