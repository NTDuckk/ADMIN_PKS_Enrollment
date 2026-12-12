# Enrollment Admin

Chạy API từ thư mục `API_Enrollment` với `npm run dev`. Sau đó chạy trong `ADMIN_Enrollment`:

```sh
npm install
npm run dev
```

Mở [trang đăng nhập admin](http://127.0.0.1:3041/login). Dùng email và mật khẩu của tài khoản Enrollment đã xác thực email, đang hoạt động và có `users.role = 'admin'` trong cơ sở dữ liệu. Đăng nhập thành công sẽ mở `/dashboard`.

Vite đọc `VITE_API_URL` từ `.env` để chuyển tiếp các yêu cầu `/api` tới máy chủ Enrollment. Giá trị mặc định là `http://localhost:5000/api`. Có thể dùng `ENROLLMENT_API_TARGET` để ghi đè địa chỉ proxy. Khi triển khai, phục vụ bản build từ `npm run build`, chuyển tiếp `/api` trên cùng origin tới API và trả `index.html` cho các route phía trình duyệt như `/login` và `/dashboard`.

Form ở `src/sections/auth`, route và kiểm tra phiên ở `src/routes`, giao diện dashboard ở `src/layout/Dashboard`, còn danh sách mục sidebar ở `src/menu-items`. API admin dùng các route `/api/auth/admin/login`, `/api/auth/admin/me` và `/api/auth/admin/logout` với JWT trong cookie HttpOnly.
