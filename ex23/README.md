# Bài 23 – Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

## Description

Thư viện giới thiệu sáu danh thắng Việt Nam trên lưới ba cột.
Rê chuột lên một ảnh để phóng ảnh lên 112% trong khi khung và tên địa danh đứng yên.
Trang dùng HTML và CSS, không cần JavaScript hoặc kết nối mạng khi mở cục bộ.

## Usage

1. Giữ nguyên hai thư mục `css` và `images` bên cạnh `index.html`.
2. Mở `index.html` bằng trình duyệt.
3. Rê chuột vào rồi ra khỏi từng ô để xem ảnh phóng to và thu về.
4. Có thể dùng phím Tab để lần lượt xem từng ảnh bằng bàn phím.

## Cách hoạt động

- `.luoi-anh` dùng CSS Grid với ba cột bằng nhau trên màn hình rộng.
- `.o-anh` bo góc 12 px và dùng `overflow: hidden` để cắt phần ảnh vượt khung.
- Mỗi ảnh cao 180 px. Thuộc tính `object-fit: cover` giữ tỉ lệ ảnh khi lấp đầy ô.
- `transform: scale(1.12)` phóng ảnh trong 0,4 giây. Khi người dùng bật giảm chuyển động, ảnh đổi kích thước ngay.
- `.lop-phu` nằm ở đáy ô. Nền chuyển dần từ trong suốt sang đen giúp chữ trắng dễ đọc.

## Tài nguyên

Sáu ảnh được sao chép từ [thư mục ảnh bài 14](../ex14/images/) vào thư mục riêng của bài 23.
Ảnh cùng địa danh nhưng góc chụp khác hình mẫu trong đề.

## Screenshots

![Thư viện ảnh ba cột trên máy tính](images/preview.jpg)

[Xem bố cục một cột trên điện thoại](images/mobile.jpg)

## Kiểm thử

Trên Chromium 133, lưới hiển thị ba cột ở 1080 và 769 px, hai cột ở 768 và 521 px, một cột ở 520, 390 và 320 px.
Cả sáu ảnh tải được ở mọi kích thước đã thử. Trang không tràn ngang.
Ở 1080 px, đã thử rê chuột vào và ra khỏi từng ảnh, kiểm tra vị trí chú thích và chuyển qua sáu ô bằng Tab.

## Author

Trần Văn Cương · 2551260995 · CSE122

Có sử dụng ChatGPT để hỗ trợ viết HTML, CSS, kiểm thử giao diện và soạn README.
