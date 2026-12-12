# Enrollment Admin

Giao diện React và Vite dành cho Admin/Staff để quản lý khóa học, môn học, giảng viên và xem danh sách ghi danh. 

## Yêu cầu

- Node.js từ `22.13.0` và npm.
- MySQL đang chạy và tài khoản kết nối có quyền trên database Enrollment.
- `API_Enrollment` chạy cùng lúc với giao diện Admin. Cổng mặc định của API là `5000`, của Admin là `3041`.

## 1. Chạy API Enrollment

Chạy theo file Readme của API_Enrollment


## 2. Chạy giao diện Admin

Mở terminal thứ hai tại thư mục gốc của dự án.

```powershell
cd ADMIN_Enrollment
npm i 
npm run dev
```

Mở [trang đăng nhập Admin](http://127.0.0.1:3041/login). Vite chuyển tiếp `/api` tới máy chủ Enrollment. Nếu API chạy ở địa chỉ khác, chỉnh `ADMIN_Enrollment/.env` rồi khởi động lại Admin.

```dotenv
VITE_API_URL=http://127.0.0.1:5000/api
```


## 3. Đăng nhập và kiểm tra

Tài khoản admin: admin
Mật khẩu admin: 123456

Sau khi đăng nhập, có thể thực hiện CRUD  **Môn học**, **Giảng viên** và **Khóa học**. Cần ít nhất một môn học và một giảng viên đang hoạt động để tạo khóa học.

Trạng thái khóa học dựa trên lịch mở và đóng đăng ký theo giờ Việt Nam. Số đã đăng ký đếm học viên có ghi danh.