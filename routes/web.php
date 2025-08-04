<?php

use App\Http\Controllers\BookingApprovalController;
use App\Http\Controllers\BookingController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\RoomController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/health-check', function () {
    return response()->json([
        'status' => 'ok',
        'timestamp' => now()->toISOString(),
    ]);
})->name('health-check');

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', [DashboardController::class, 'index'])->name('dashboard');
    
    // Room management routes (admin only for create/edit/delete)
    Route::resource('rooms', RoomController::class)->except(['index', 'show']);
    Route::get('rooms', [RoomController::class, 'index'])->name('rooms.index');
    Route::get('rooms/{room}', [RoomController::class, 'show'])->name('rooms.show');
    
    // Booking routes
    Route::resource('bookings', BookingController::class);
    
    // Booking approval routes (admin only)
    Route::post('bookings/{booking}/approve', [BookingApprovalController::class, 'store'])->name('bookings.approve');
    Route::delete('bookings/{booking}/approve', [BookingApprovalController::class, 'destroy'])->name('bookings.reject');
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
