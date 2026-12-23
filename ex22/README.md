# Bài 22 – Chuyển đổi giao diện Sáng / Tối với CSS Variables và JavaScript

## Description

Trang minh họa cách đổi bảng màu cho ba thẻ nội dung bằng một công tắc.
Giao diện ban đầu ở chế độ tối theo hình mẫu trang 164 của đề.
Trang không tải ảnh, phông chữ hay thư viện bên ngoài.

## Usage

1. Mở `index.html` cùng các thư mục `css` và `js` trong trình duyệt.
2. Bấm công tắc bên phải tiêu đề để chuyển sang chế độ sáng.
3. Bấm lần nữa để trở lại chế độ tối.
4. Có thể dùng Tab để chọn công tắc rồi nhấn Enter hoặc phím cách.
5. Khi tải lại, trang trở về chế độ tối ban đầu.

## Cách hoạt động

- `css/style.css` đặt năm biến màu trong `:root` và ghi đè chúng ở `body.toi`.
- `js/script.js` dùng `classList.toggle('toi')` để đổi trạng thái.
- Kết quả trả về đồng bộ dòng thông báo cuối trang và thuộc tính `aria-checked`.
- Chấm tròn dịch chuyển 32 px trong công tắc 64 × 32 px.
- Thời gian chuyển màu là 0,3 giây và giảm về 0 khi người dùng yêu cầu giảm chuyển động.

## Screenshots

![Chế độ tối](images/preview.jpg)

![Chế độ sáng](images/light.jpg)

[Xem bố cục điện thoại](images/mobile.jpg)

Các ảnh chụp này chỉ dùng để minh họa README.

## Kiểm thử

Đã thử trên Chromium 133 với các chiều rộng 320, 390, 768, 769 và 1080 px.
Khi dùng chuột và bàn phím, nền trang, vị trí chấm tròn và thông báo đổi đồng bộ.
Không ghi nhận lỗi JavaScript hoặc tràn ngang trong các lần thử.

## Author

Trần Văn Cương · 2551260995 · CSE122

Có sử dụng ChatGPT để hỗ trợ viết mã, kiểm thử và soạn README.
