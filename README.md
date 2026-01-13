# Login Demo - Hệ Thống Đăng Nhập Modern

## 📁 Cấu Trúc Project

```
web3D/
├── backend/
│   ├── package.json
│   ├── server.js
│   └── .gitignore
│
└── frontend/
    ├── index.html
    ├── vite.config.js
    ├── package.json
    ├── .gitignore
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── App.css
        └── pages/
            ├── Login.jsx
            ├── Login.css
            ├── Register.jsx
            ├── Register.css
            ├── Home.jsx
            └── Home.css
```

## 🚀 Cách Chạy Project

### 1️⃣ Backend (Terminal 1)

```bash
cd backend
npm install
npm start
```

Server chạy ở: **http://localhost:5000**

### 2️⃣ Frontend (Terminal 2)

```bash
cd frontend
npm install
npm run dev
```

Frontend chạy ở: **http://localhost:3000**

## 🎯 Tài Khoản Demo

Email: `demo@example.com`
Password: `123456`

## ✨ Tính Năng

- ✅ Đăng ký tài khoản mới
- ✅ Đăng nhập & xác thực
- ✅ Trang chủ người dùng
- ✅ Lưu session (localStorage)
- ✅ Giao diện hiện đại (gradient, card, shadow)
- ✅ Responsive (Desktop + Mobile)
- ✅ Form validation
- ✅ Loading states

## 📝 API Endpoints

### Register
- **POST** `/api/register`
- Body: `{ email, password, name }`

### Login
- **POST** `/api/login`
- Body: `{ email, password }`

### Get User
- **GET** `/api/user/:id`

## 🛠️ Tech Stack

- **Frontend**: React 18 + Vite + CSS3
- **Backend**: Node.js + Express + CORS
- **Storage**: In-memory (mất khi reload server)
- **No DB**: Không sử dụng database

## 📱 Responsive

- Desktop (1920px+)
- Tablet (768px - 1024px)
- Mobile (< 768px)

## 🎨 UI Features

- Gradient background (xanh-tím)
- Card layout với shadow
- Smooth animations
- Form focus effects
- Button hover effects
- Error/Success messages
- System font (native)

---

**Created for Demo Purpose** 🎉
