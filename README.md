# User Management System

Hệ thống quản lý người dùng với authentication và authorization.

## Tính năng

- ✅ Đăng ký và đăng nhập người dùng
- ✅ Xác thực JWT cho các request
- ✅ Phân quyền theo role (admin, mod, user)
- ✅ Đổi mật khẩu
- ✅ CRUD sản phẩm với phân quyền

## Cài đặt

1. Clone repository
2. Cài đặt dependencies:
```bash
npm install
```

3. Tạo file `.env` từ `.env.example`:
```bash
copy .env.example .env
```

4. Cập nhật thông tin trong file `.env`

5. Chạy server:
```bash
npm start
```

Hoặc chạy ở chế độ development:
```bash
npm run dev
```

## API Endpoints

### Authentication

#### Đăng ký
```
POST /api/auth/register
Body: {
  "username": "user1",
  "email": "user@example.com",
  "password": "password123",
  "role": "user"
}
```

#### Đăng nhập
```
POST /api/auth/login
Body: {
  "email": "user@example.com",
  "password": "password123"
}
```

#### Đổi mật khẩu
```
PUT /api/auth/change-password
Headers: Authorization: Bearer <token>
Body: {
  "oldPassword": "password123",
  "newPassword": "newpassword123"
}
```

#### Lấy thông tin user hiện tại
```
GET /api/auth/me
Headers: Authorization: Bearer <token>
```

### Products

#### Lấy tất cả sản phẩm (Public - không cần đăng nhập)
```
GET /api/products
```

#### Tạo sản phẩm (mod, admin)
```
POST /api/products
Headers: Authorization: Bearer <token>
Body: {
  "name": "Product Name",
  "description": "Product Description",
  "price": 99.99
}
```

#### Cập nhật sản phẩm (mod, admin)
```
PUT /api/products/:id
Headers: Authorization: Bearer <token>
Body: {
  "name": "Updated Name",
  "description": "Updated Description",
  "price": 149.99
}
```

#### Xóa sản phẩm (admin only)
```
DELETE /api/products/:id
Headers: Authorization: Bearer <token>
```

## Phân quyền

- **admin**: Full quyền (Read All, Create, Update, Delete)
- **mod**: Read All, Create, Update
- **user**: Chỉ xem sản phẩm (không cần đăng nhập)

## Công nghệ sử dụng

- Node.js
- Express.js
- MongoDB + Mongoose
- JWT (JSON Web Tokens)
- bcryptjs (mã hóa mật khẩu)
