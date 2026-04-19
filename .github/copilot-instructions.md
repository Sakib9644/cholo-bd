# Copilot Instructions for CHOLO BD

## Project Overview
CHOLO BD is a Laravel 11 + React community network platform for Bangladesh. It includes:
- User authentication and profiles
- Social feed with posts/comments/likes
- Real-time messaging
- User verification system
- Admin dashboard
- Freelance hiring section

## Tech Stack
- **Backend:** Laravel 11 with Sanctum
- **Frontend:** React 18 with Vite
- **Styling:** Tailwind CSS
- **Database:** MySQL

## Key Directories
- `app/Models` - Eloquent models
- `app/Http/Controllers` - API and Admin controllers
- `database/migrations` - Database schema
- `resources/js` - React components and pages
- `routes` - API and web routes

## Running the Project

### Setup
1. `composer install` - Install PHP dependencies
2. `npm install` - Install Node dependencies
3. `cp .env.example .env` - Configure environment
4. `php artisan key:generate` - Generate app key
5. `php artisan migrate` - Run database migrations

### Development
- Terminal 1: `php artisan serve` (starts Laravel at http://localhost:8000)
- Terminal 2: `npm run dev` (starts Vite dev server)

### Building
- `npm run build` - Production build of React frontend

## Architecture Notes
- Monolithic Laravel app with SPA React frontend
- API-first design with Sanctum token authentication
- Middleware protects admin routes (check is_admin flag on users table)
- Database relationships properly configured with foreign keys
- Vite handles hot module reloading during development

## Common Tasks
- **Add Model:** Create file in `app/Models/`, add migration, update relationships
- **Add API Endpoint:** Create controller in `app/Http/Controllers/Api/`, add route in `routes/api.php`
- **Add React Component:** Create in `resources/js/components/`, import where needed
- **Admin Feature:** Use admin middleware in routes, check user role in controllers

## Database Schema
- Users (with verification status, professional icons)
- Posts (with user relation)
- Comments (linked to posts and users)
- Likes (for posts and comments)
- Messages (direct messaging between users)
- Verifications (NID upload status tracking)
- Skills (user skills with endorsements)
- Hire Listings (job postings)
- Notifications (user notifications)
