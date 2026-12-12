# Enrollment Admin

Chạy API từ thư mục `API_Enrollment` với `npm run dev`. Sau đó chạy trong `ADMIN_Enrollment`:

```sh
npm install
npm run dev
```

Mở [trang đăng nhập admin](http://127.0.0.1:3041/login). Dùng email và mật khẩu của tài khoản Enrollment đã xác thực email, đang hoạt động và có `users.role` là `admin` hoặc `staff`. Đăng nhập thành công sẽ mở `/dashboard`.

Vite đọc `VITE_API_URL` từ `.env` để chuyển tiếp các yêu cầu `/api` tới máy chủ Enrollment. Giá trị mặc định là `http://localhost:5000/api`. Có thể dùng `ENROLLMENT_API_TARGET` để ghi đè địa chỉ proxy. Khi triển khai, phục vụ bản build từ `npm run build`, chuyển tiếp `/api` trên cùng origin tới API và trả `index.html` cho các route phía trình duyệt như `/login` và `/dashboard`.

Form ở `src/sections/auth`, route và kiểm tra phiên ở `src/routes`, giao diện dashboard ở `src/layout/Dashboard`, còn danh sách mục sidebar ở `src/menu-items`. API admin dùng các route `/api/auth/admin/login`, `/api/auth/admin/me` và `/api/auth/admin/logout` với JWT trong cookie HttpOnly.

## Quản lý khóa học

Chạy `npm run migrate` trong `API_Enrollment` để cập nhật cấu trúc bảng `courses`. Với khóa học cũ, migration dùng lịch học để điền những mốc đăng ký còn thiếu. Mở **Khóa học** trên sidebar để tìm kiếm, lọc và quản lý khóa học. Môn học và giảng viên được lấy từ các bản ghi đang hoạt động trong `subject` và `teacher`.

Trạng thái dùng lịch mở và đóng đăng ký theo giờ Việt Nam. Form thêm và sửa mở ngay trong danh sách. Nội dung khóa học dùng CKEditor 5. Đặt `VITE_CKEDITOR_LICENSE_KEY` trong môi trường Admin để dùng khóa bản quyền của bạn. Giá trị mặc định `GPL` dành cho trường hợp sử dụng phù hợp với giấy phép GPL.

Số đã đăng ký đếm học viên có ghi danh `pending` hoặc `confirmed`. Xóa khóa học đánh dấu `deleted_at` và giữ dữ liệu ghi danh. Khóa học cũ thiếu tên hiển thị theo mã khóa học cho đến khi được đặt tên.
