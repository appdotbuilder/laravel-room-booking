<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreBookingRequest;
use App\Models\Booking;
use App\Models\Room;
use Illuminate\Http\Request;
use Inertia\Inertia;

class BookingController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $user = auth()->user();
        
        if ($user->isAdmin()) {
            $bookings = Booking::with(['user', 'room', 'approver'])
                ->latest()
                ->paginate(15);
        } else {
            $bookings = Booking::with(['room', 'approver'])
                ->where('user_id', $user->id)
                ->latest()
                ->paginate(15);
        }
        
        return Inertia::render('bookings/index', [
            'bookings' => $bookings
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $rooms = Room::active()->orderBy('name')->get();
        
        return Inertia::render('bookings/create', [
            'rooms' => $rooms
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreBookingRequest $request)
    {
        $data = $request->validated();
        $data['user_id'] = auth()->id();

        // Check if room is available
        $room = Room::findOrFail($data['room_id']);
        if (!$room->isAvailable($data['booking_date'], $data['start_time'], $data['end_time'])) {
            return back()->withErrors([
                'room_id' => 'The selected room is not available at the requested time.'
            ]);
        }

        $booking = Booking::create($data);

        return redirect()->route('bookings.show', $booking)
            ->with('success', 'Booking request submitted successfully. Awaiting admin approval.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Booking $booking)
    {
        // Users can only view their own bookings unless they're admin
        if (!auth()->user()->isAdmin() && $booking->user_id !== auth()->id()) {
            abort(403);
        }

        $booking->load(['user', 'room', 'approver']);

        return Inertia::render('bookings/show', [
            'booking' => $booking
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Booking $booking)
    {
        // Users can only edit their pending bookings
        if (!auth()->user()->isAdmin() && ($booking->user_id !== auth()->id() || $booking->status !== 'pending')) {
            abort(403);
        }

        $rooms = Room::active()->orderBy('name')->get();

        return Inertia::render('bookings/edit', [
            'booking' => $booking,
            'rooms' => $rooms
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(StoreBookingRequest $request, Booking $booking)
    {
        // Users can only edit their pending bookings
        if (!auth()->user()->isAdmin() && ($booking->user_id !== auth()->id() || $booking->status !== 'pending')) {
            abort(403);
        }

        $data = $request->validated();

        // Check if room is available (excluding current booking)
        $room = Room::findOrFail($data['room_id']);
        if (!$room->isAvailable($data['booking_date'], $data['start_time'], $data['end_time'], $booking->id)) {
            return back()->withErrors([
                'room_id' => 'The selected room is not available at the requested time.'
            ]);
        }

        $booking->update($data);

        return redirect()->route('bookings.show', $booking)
            ->with('success', 'Booking updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Booking $booking)
    {
        // Users can only delete their own bookings, admins can delete any
        if (!auth()->user()->isAdmin() && $booking->user_id !== auth()->id()) {
            abort(403);
        }

        $booking->delete();

        return redirect()->route('bookings.index')
            ->with('success', 'Booking deleted successfully.');
    }
}