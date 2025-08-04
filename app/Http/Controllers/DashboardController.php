<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\Room;
use Inertia\Inertia;

class DashboardController extends Controller
{
    /**
     * Display the dashboard.
     */
    public function index()
    {
        $user = auth()->user();
        
        if ($user->isAdmin()) {
            $stats = [
                'total_rooms' => Room::count(),
                'active_rooms' => Room::active()->count(),
                'pending_bookings' => Booking::pending()->count(),
                'today_bookings' => Booking::whereDate('booking_date', today())
                    ->where('status', 'approved')
                    ->count(),
            ];
            
            $recentBookings = Booking::with(['user', 'room'])
                ->latest()
                ->limit(5)
                ->get();
        } else {
            $stats = [
                'my_bookings' => Booking::where('user_id', $user->id)->count(),
                'pending_bookings' => Booking::where('user_id', $user->id)->pending()->count(),
                'approved_bookings' => Booking::where('user_id', $user->id)->approved()->count(),
                'upcoming_bookings' => Booking::where('user_id', $user->id)
                    ->approved()
                    ->where('booking_date', '>=', today())
                    ->count(),
            ];
            
            $recentBookings = Booking::with(['room', 'approver'])
                ->where('user_id', $user->id)
                ->latest()
                ->limit(5)
                ->get();
        }
        
        return Inertia::render('dashboard', [
            'stats' => $stats,
            'recentBookings' => $recentBookings,
        ]);
    }
}