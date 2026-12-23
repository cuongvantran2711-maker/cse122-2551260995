# Bài 20 – Phòng thí nghiệm hiệu ứng ảnh với CSS3 và SVG Filter

## Description

Trang hiển thị ảnh hoa hồng và dòng chữ nghiêng “Special For You”.
Màu vàng chuyển sắc được giới hạn trong nét chữ bằng `background-clip: text`.
Mỗi lần chọn một nút, JavaScript thay lớp CSS trên ảnh và cập nhật `aria-pressed`.

| Nút | Thay đổi trên ảnh |
| --- | --- |
| Gray, Xray, Invert | Chuyển xám, đảo ảnh xám và tăng tương phản, hoặc đảo màu gốc |
| FlipH, FlipV | Lật ngang hoặc dọc bằng cách đổi dấu hệ số co giãn của một trục |
| Glow, Shadow, Bold Shadow, DropShadow | Tạo quầng sáng, bóng mềm, bóng đậm hoặc bóng theo đường viền ảnh |
| Blur, Mask, Alpha | Làm mờ chi tiết, làm mờ dần viền hoặc giảm độ đục còn 50% |
| Wave | Dùng nhiễu từ feTurbulence để dịch điểm ảnh qua feDisplacementMap trong bộ lọc #song |

## Usage

1. Giữ nguyên các thư mục `css`, `js` và `images` cạnh `index.html`.
2. Mở `index.html` trực tiếp trong trình duyệt. Không cần cài thư viện.
3. Nhấn một nút hoặc dùng Tab rồi Enter để chọn hiệu ứng.
4. Chọn Gray để trở về trạng thái lúc mới mở.

## Screenshots

![Ảnh chụp trong Chromium ở kích thước 900 × 720](images/preview.jpg)

## Tài nguyên

Ảnh GIF lấy từ [bài 5](../ex05/images/rose.gif) trong cùng kho mã.
Bài này giữ tên `images/hoahong.gif` theo đặc tả cụ thể trên trang 150 của đề, dù hướng dẫn chung yêu cầu tên tiếng Anh.
Ảnh chụp giao diện được lưu riêng trong `images/preview.jpg`.

## Kiểm thử

Đã chạy trên Chromium 133 ở 320 × 640, 390 × 844, 667 × 375, 768 × 1024 và 900 × 720.
Đã kiểm tra ảnh tải được, Gray mặc định, 13 lần chọn ở mỗi kích thước và phím Enter để quay về Gray.
Mỗi lần chọn chỉ có một nút xanh. Trang vừa khung nhìn ở cả năm kích thước.
Đây là kết quả thử trên trình duyệt, chưa có điểm chấm của hệ thống.

## Author

Trần Văn Cương · 2551260995 · CSE122

Có sử dụng ChatGPT để hỗ trợ đọc đề, viết mã, kiểm thử và soạn tài liệu bài 20.
