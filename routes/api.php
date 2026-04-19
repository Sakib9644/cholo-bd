<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\PostController;
use App\Http\Controllers\Api\CommentController;
use App\Http\Controllers\Api\LikeController;
use App\Http\Controllers\Api\UserController;
use App\Http\Controllers\Api\MessageController;
use App\Http\Controllers\Api\VerificationController;
use App\Http\Controllers\Api\FollowController;
use App\Http\Controllers\Api\ConnectionController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\UserController as AdminUserController;
use App\Http\Controllers\Admin\PostController as AdminPostController;
use App\Http\Controllers\Admin\VerificationController as AdminVerificationController;

// Public Auth Routes
Route::post('/auth/register', [AuthController::class, 'register']);
Route::post('/auth/login', [AuthController::class, 'login']);

// Protected Routes
Route::middleware('auth:sanctum')->group(function () {
    // Auth
    Route::post('/auth/logout', [AuthController::class, 'logout']);
    Route::get('/auth/user', [AuthController::class, 'user']);

    // Posts
    Route::get('/posts', [PostController::class, 'index']);
    Route::post('/posts', [PostController::class, 'store']);
    Route::get('/posts/{id}', [PostController::class, 'show']);
    Route::delete('/posts/{id}', [PostController::class, 'destroy']);

    // Comments
    Route::post('/posts/{post}/comments', [CommentController::class, 'store']);
    Route::delete('/comments/{comment}', [CommentController::class, 'destroy']);

    // Likes
    Route::post('/posts/{post}/like', [LikeController::class, 'togglePost']);
    Route::post('/comments/{comment}/like', [LikeController::class, 'toggleComment']);

    // Users
    Route::get('/users', [UserController::class, 'index']);
    Route::get('/users/{id}', [UserController::class, 'show']);
    Route::post('/users/{user}/follow', [FollowController::class, 'toggle']);
    Route::post('/users/{user}/connect', [ConnectionController::class, 'toggle']);
    Route::put('/profile', [UserController::class, 'update']);
    Route::get('/profile', [UserController::class, 'profile']);

    // Messages
    Route::get('/messages', [MessageController::class, 'index']);
    Route::post('/messages/{user}', [MessageController::class, 'store']);
    Route::get('/conversations/{user}', [MessageController::class, 'conversation']);

    // Verification
    Route::post('/verification', [VerificationController::class, 'store']);
    Route::get('/verification', [VerificationController::class, 'show']);

    // Admin Routes
    Route::middleware('check.admin')->prefix('admin')->group(function () {
        Route::get('/dashboard', [DashboardController::class, 'index']);
        
        Route::get('/users', [AdminUserController::class, 'index']);
        Route::get('/users/{id}', [AdminUserController::class, 'show']);
        Route::delete('/users/{id}', [AdminUserController::class, 'destroy']);
        Route::put('/users/{id}/verify', [AdminUserController::class, 'toggleVerification']);

        Route::get('/posts', [AdminPostController::class, 'index']);
        Route::delete('/posts/{id}', [AdminPostController::class, 'destroy']);

        Route::get('/verifications', [AdminVerificationController::class, 'index']);
        Route::put('/verifications/{id}/approve', [AdminVerificationController::class, 'approve']);
        Route::put('/verifications/{id}/reject', [AdminVerificationController::class, 'reject']);
    });
});
