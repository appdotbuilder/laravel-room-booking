<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use Illuminate\Http\Request;
use Inertia\Inertia;

class BookingApprovalController extends Controller
{
    /**
     * Approve a booking.
     */
    public function store(Request $request, Booking $booking)
    {
        // Only admins can approve bookings
        if (!auth()->user()->isAdmin()) {
            abort(403);
        }

        $request->validate([
            'admin_notes' => 'nullable|string|max:500',
        ]);

        $booking->update([
            'status' => 'approved',
            'admin_notes' => $request->admin_notes,
            'approved_by' => auth()->id(),
            'approved_at' => now(),
        ]);

        return back()->with('success', 'Booking approved successfully.');
    }

    /**
     * Reject a booking.
     */
    public function destroy(Request $request, Booking $booking)
    {
        // Only admins can reject bookings
        if (!auth()->user()->isAdmin()) {
            abort(403);
        }

        $request->validate([
            'admin_notes' => 'required|string|max:500',
        ]);

        $booking->update([
            'status' => 'rejected',
            'admin_notes' => $request->admin_notes,
            'approved_by' => auth()->id(),
            'approved_at' => now(),
        ]);

        return back()->with('success', 'Booking rejected successfully.');
    }
}