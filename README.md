* A Laravel + React Community Network Project

## 🚀 Features

✅ User Authentication (Register/Login)
✅ Feed with Posts, Comments, Likes, Shares
✅ User Profiles with Bio, Skills, Verification
✅ Real-time Messaging (Tong)
✅ BhaiHelp - Community Help Section
✅ Hire - Freelance/Job Posting
✅ Admin Dashboard
✅ User Verification System (NID Upload)
✅ Notifications
✅ Professional Icons/Skills System

## 📋 Setup Instructions

### 1. Install Dependencies

```bash
# Install PHP dependencies
composer install

# Install Node dependencies
npm install
```

### 2. Environment Setup

```bash
# Copy example environment
cp .env.example .env

# Generate app key
php artisan key:generate
```

### 3. Database Setup

```bash
# Run migrations
php artisan migrate

# Seed database (optional)
php artisan db:seed
```

### 4. Build Frontend

```bash
# Development mode with hot reload
npm run dev

# Production build
npm run build
```

### 5. Run Server

```bash
# Start Laravel server
php artisan serve

# In another terminal, start Vite dev server
npm run dev
```

The application will be available at `http://localhost:8000`

## 📁 Project Structure

```
├── app/
│   ├── Models/              # Database models
│   ├── Http/Controllers/
│   │   ├── Api/            # API controllers
│   │   └── Admin/          # Admin controllers
├── database/
│   └── migrations/         # Database migrations
├── resources/
│   ├── js/
│   │   ├── pages/         # React pages
│   │   ├── components/    # React components
│   │   ├── admin/         # Admin dashboard
│   │   └── App.jsx        # Main app component
│   └── views/             # Blade templates
├── routes/
│   ├── api.php           # API routes
│   └── web.php           # Web routes
├── config/               # Configuration files
└── storage/              # File uploads
```

## 🔑 Key Endpoints

### Authentication
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/user`

### Posts
- `GET /api/posts`
- `POST /api/posts`
- `GET /api/posts/{id}`
- `DELETE /api/posts/{id}`

### Users
- `GET /api/users/{id}`
- `PUT /api/profile`
- `GET /api/profile`

### Messages
- `GET /api/messages`
- `POST /api/messages/{user}`
- `GET /api/conversations/{user}`

### Admin (requires admin role)
- `GET /api/admin/dashboard`
- `GET /api/admin/users`
- `DELETE /api/admin/users/{id}`
- `GET /api/admin/verifications`
- `PUT /api/admin/verifications/{id}/approve`

## 🛠️ Tech Stack

- **Backend:** Laravel 11
- **Frontend:** React 18
- **Styling:** Tailwind CSS
- **Build Tool:** Vite
- **Database:** MySQL
- **Authentication:** Laravel Sanctum

## 📝 Notes

- Update database credentials in `.env` before running migrations
- Make sure MySQL is running
- Admin users need `is_admin = 1` in the database

## 🤝 Contributing

Feel free to fork and contribute to this project!

## 📄 License

MIT License
