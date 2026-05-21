# 3BD PLUSWARE — Project Context

> **คำแนะนำสำหรับ Claude:** ไฟล์นี้บันทึก context ของ project paste ให้ Claude ตอนเริ่มแชทใหม่เพื่อให้ทำงานต่อได้เลย

---

## 📋 Project Overview

**ชื่อบริษัท:** 3BD PLUSWARE
**ประเภท:** บริษัท IT ให้คำปรึกษา ออกแบบ พัฒนาเทคโนโลยีสารสนเทศ
**ลูกค้าหลัก:** หน่วยงานรัฐ, ทหาร (กองทัพอากาศ - Flight Simulator, กองทัพบก - อุปกรณ์ IT)

---

## 🛠️ Tech Stack

### Frontend
- **Path:** `D:\3bd-plusware`
- **Framework:** React + Vite
- **Styling:** Tailwind CSS v4 (ใช้ @import "tailwindcss")
- **Routing:** react-router-dom
- **Animation:** framer-motion
- **HTTP:** axios
- **Port:** 3000 (เปลี่ยนใน vite.config.js)

### Backend
- **Path:** `D:\3bd-plusware\3bd-backend`
- **Framework:** Fastify
- **Database driver:** pg
- **Auth:** @fastify/jwt, bcrypt
- **Port:** 4000

### Database
- **PostgreSQL 18** (path: `D:\PostgreSQL\18`)
- **Database name:** `3bd_db`
- **Service name:** `postgresql-x64-18`

---

## 🎨 Brand Identity

### Colors
- Navy: `#0A1628` (primary dark)
- Red: `#CC1F2D` (accent)
- Royal Blue: `#1B3A6B` (secondary)
- White: `#F0F4FF`
- Gray: `#8892A4`

### Fonts
- Heading: Plus Jakarta Sans
- Body: Inter
- Military/Accent: Barlow Condensed

### Style
- Minimal + Modern + Military-inspired
- Day/Night mode toggle
- Animation (framer-motion)
- ภาษา TH/EN toggle

---

## 📁 Project Structure
3bd-plusware/                    # Frontend
├── src/
│   ├── api/
│   │   └── index.js             # axios + API functions
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── DashboardLayout.jsx
│   │   └── sections/
│   │       ├── Hero.jsx
│   │       ├── About.jsx
│   │       ├── Services.jsx
│   │       ├── Portfolio.jsx
│   │       └── Contact.jsx
│   ├── context/
│   │   ├── ThemeContext.jsx
│   │   └── AuthContext.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   └── dashboard/
│   │       ├── AdminDashboard.jsx
│   │       ├── StaffDashboard.jsx
│   │       └── CustomerDashboard.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
└── package.json
3bd-backend/                     # Backend
├── src/
│   ├── db/
│   │   └── index.js             # pg pool
│   ├── routes/
│   │   ├── auth.js
│   │   ├── contact.js
│   │   ├── portfolio.js
│   │   └── services.js
│   └── index.js                 # main server
├── .env
└── package.json
---

## 🗄️ Database Schema

```sql
users (id, name, email, password, role, created_at, updated_at)
  - role: 'admin' | 'staff' | 'customer'

contacts (id, name, email, phone, subject, message, is_read, created_at)

services (id, title, title_th, description, description_th, icon, 
          tags TEXT[], order_num, coming_soon, created_at, updated_at)

portfolio (id, title, title_th, client, category, year, description, 
           tags TEXT[], image_url, created_at, updated_at)
```

---

## 🔑 Credentials

**Admin User:**
- Email: `admin@3bdplusware.com`
- Password: `P@ssword010`
- Role: `admin`

**Database:**
- User: `postgres`
- Password: (ที่ตั้งตอนติดตั้ง PostgreSQL)
- Port: 5432

**JWT Secret:** `3bd-plusware-super-secret-key-2024`

---

## ✅ Progress

### Frontend
- [x] Project setup (Vite + React + Tailwind v4)
- [x] Theme Context (Day/Night mode)
- [x] Auth Context
- [x] Navbar (TH/EN toggle, Dark mode)
- [x] Hero Section
- [x] About Section
- [x] Services Section (6 services)
- [x] Portfolio Section (filter ได้)
- [x] Contact Section (ฟอร์ม)
- [x] Footer
- [x] Login page
- [x] DashboardLayout
- [x] AdminDashboard (stats)
- [ ] StaffDashboard
- [ ] CustomerDashboard
- [ ] CRUD Portfolio pages
- [ ] CRUD Services pages
- [ ] View Contacts page

### Backend
- [x] Fastify setup
- [x] PostgreSQL connection
- [x] Auth routes (register, login, me)
- [x] Contact routes
- [x] Portfolio routes (CRUD)
- [x] Services routes (CRUD)
- [x] JWT authentication
- [x] Health check

### Database
- [x] Database `3bd_db` created
- [x] Tables created (users, contacts, services, portfolio)
- [x] Admin user inserted

---

## 🚀 How to Start (เปิดเครื่องใหม่)

### 1. Start PostgreSQL
เปิด PowerShell **as Administrator**:
```powershell
Start-Service -Name "postgresql-x64-18"
```

### 2. Start Backend
```powershell
cd D:\3bd-plusware\3bd-backend
npm run dev
```
→ Server: http://localhost:4000

### 3. Start Frontend
เปิด Terminal ใหม่:
```powershell
cd D:\3bd-plusware
npm run dev
```
→ Web: http://localhost:3000

---

## 🐛 Known Issues / Notes

- Tailwind v4 ใช้ `@import "tailwindcss"` ไม่ใช้ `@tailwind` directives
- ใน Tailwind v4 ไม่ใช้ `@layer` / `@apply` แบบเดิม ต้องเขียน CSS ปกติ
- ใน PostgreSQL ห้ามใช้คำ reserved เช่น `desc` ต้องใช้ `description`
- Hash password ก่อน insert เข้า DB เสมอ
- Frontend port = 3000 (เปลี่ยนจาก default 5173 เพราะ permission denied)

---

## 📝 Next Steps

1. แก้ปัญหา PostgreSQL start (ต้องรัน PowerShell as Admin)
2. ทดสอบ Login flow ให้ผ่าน
3. สร้าง Dashboard pages สำหรับ Staff และ Customer
4. สร้าง CRUD pages สำหรับ Admin (Portfolio, Services, Contacts)
5. เชื่อม Portfolio และ Services section ของ Home กับ API จริง
6. Deploy:
   - Frontend → Railway (เหมือน devops_miniPJ)
   - Backend → Railway
   - Database → Railway PostgreSQL หรือ Supabase

---

## 💬 Conversation Style Preferences

- พิมพ์ภาษาไทย
- อธิบายแบบเข้าใจง่าย ใช้ตัวอย่าง/เปรียบเทียบ
- ทำทีละขั้นตอน ไม่ลงรายละเอียดเยอะเกินไป
- ส่วนใหญ่ copy โค้ดไปก่อน อธิบายทีหลัง
- ใช้ตาราง emoji icon เพื่อช่วยอ่านง่าย