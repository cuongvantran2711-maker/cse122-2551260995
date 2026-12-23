# Bài 17 – Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)

## Mô tả

Biểu mẫu đăng ký minh họa cách kiểm tra dữ liệu người dùng nhập bằng JavaScript phía trình duyệt.

> Lưu ý về phạm vi: Nội dung PDF chi tiết của VietCodeDi chưa truy cập được trong phiên làm việc. Bản này được triển khai theo tên và mục tiêu chung của bài tập; cần đối chiếu các tiêu chí chi tiết của giảng viên trước khi xác nhận hoàn tất tuyệt đối.

## Trường dữ liệu và quy tắc kiểm tra

- Họ và tên: bắt buộc, tối thiểu 2 ký tự, không chứa chữ số.
- Email: bắt buộc, kiểm tra định dạng cơ bản.
- Số điện thoại: bắt buộc, bắt đầu bằng 0 và có 10 hoặc 11 chữ số.
- Mật khẩu: tối thiểu 8 ký tự, gồm chữ hoa, chữ thường và chữ số.
- Xác nhận mật khẩu: phải trùng mật khẩu.
- Điều khoản: phải được chọn.

Thông báo lỗi hiển thị ngay dưới từng trường. Khi gửi biểu mẫu, tất cả trường được kiểm tra lại; nếu hợp lệ, trang hiển thị thông báo thành công. Đây là bài thực hành kiểm tra phía client, không gửi dữ liệu đến máy chủ.

## Cấu trúc thư mục

```text
ex17/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── README.md
└── .gitignore
```

## Cách chạy

Mở `index.html` bằng trình duyệt hiện đại có bật JavaScript. Không cần cài thư viện ngoài.

## Tác giả

Trần Văn Cương · 2551260995  
GitHub: https://github.com/cuongvantran2711-maker

ChatGPT hỗ trợ xây dựng và rà soát mã nguồn.
