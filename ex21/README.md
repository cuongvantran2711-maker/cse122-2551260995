# Bài 21 – Bố cục cổng thông tin 4 vùng với CSS Grid Areas

## Description

Trang bài tập Lập trình Web dùng CSS Grid để chia giao diện thành bốn vùng.
Banner chiếm cả ba cột ở hàng đầu. Hàng dưới gồm menu 200 px, nội dung co giãn và cột quảng cáo 160 px.
Ở chiều rộng từ 768 px trở xuống, bốn vùng xếp dọc theo thứ tự đọc.

## Usage

1. Mở `index.html` trong trình duyệt hiện đại, giữ nguyên hai thư mục `css` và `images`.
2. Chọn một trong bốn chủ đề từ menu để đọc bài tập.
3. Từ mục HTML, chọn “Đảo chuỗi” để mở phần JavaScript và đánh dấu bài tương ứng.
4. Thu nhỏ cửa sổ để quan sát cách bố cục chuyển thành một cột.

## Cách hoạt động

- `css/style.css` khai báo bản đồ vùng bằng `grid-template-areas`.
- Mỗi liên kết trỏ đến một ID trong trang. CSS dùng `:target` và `:has()` để hiện phần được chọn.
- Ba liên kết xử lý chuỗi mở nội dung bài tập minh họa.

## Tài nguyên

Bốn ảnh minh họa được dựng mới vì bản đề trực tuyến không kèm tệp ảnh gốc.
Tên ảnh giữ theo danh sách cụ thể trên trang 157 của PDF để đối chiếu với đề.
Logo và nền đầu trang là `images/LogoTT.gif` và `images/Nen_banner.jpg`.
Hai ảnh ở cột phải là `images/Qcao01.gif` và `images/Qcao02.gif`.

## Screenshots

![Giao diện ba cột](images/preview.jpg)

[Xem giao diện một cột trên điện thoại](images/mobile.jpg)

## Kiểm thử

Đã thử 9 liên kết ở các chiều rộng 320, 390, 768, 769 và 1080 px trên Chromium 133.
Các liên kết mở đúng nội dung, không có cuộn ngang hoặc yêu cầu tải ảnh thất bại.

## Author

Trần Văn Cương · 2551260995 · CSE122

Có sử dụng ChatGPT để hỗ trợ viết mã, dựng ảnh minh họa, kiểm thử và soạn README.
