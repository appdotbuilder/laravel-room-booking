<?php

namespace Tests\Feature;

use App\Models\Booking;
use App\Models\Room;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class RoomBookingTest extends TestCase
{
    use RefreshDatabase;

    protected User $admin;
    protected User $user;
    protected Room $room;

    protected function setUp(): void
    {
        parent::setUp();
        
        $this->admin = User::factory()->admin()->create();
        $this->user = User::factory()->create();
        $this->room = Room::factory()->create();
    }

    public function test_admin_can_create_room(): void
    {
        $response = $this->actingAs($this->admin)
            ->post(route('rooms.store'), [
                'name' => 'Test Room',
                'description' => 'A test room',
                'location' => 'Test Location',
                'facilities' => ['WiFi', 'Projector'],
                'capacity' => 10,
                'is_active' => true,
            ]);

        $response->assertRedirect();
        $this->assertDatabaseHas('rooms', [
            'name' => 'Test Room',
            'location' => 'Test Location',
            'capacity' => 10,
        ]);
    }

    public function test_regular_user_cannot_create_room(): void
    {
        $response = $this->actingAs($this->user)
            ->post(route('rooms.store'), [
                'name' => 'Test Room',
                'location' => 'Test Location',
                'capacity' => 10,
            ]);

        $response->assertForbidden();
    }

    public function test_user_can_create_booking(): void
    {
        $response = $this->actingAs($this->user)
            ->post(route('bookings.store'), [
                'room_id' => $this->room->id,
                'booking_date' => now()->addDay()->format('Y-m-d'),
                'start_time' => '09:00',
                'end_time' => '11:00',
                'purpose' => 'Team meeting',
            ]);

        $response->assertRedirect();
        $this->assertDatabaseHas('bookings', [
            'user_id' => $this->user->id,
            'room_id' => $this->room->id,
            'status' => 'pending',
        ]);
    }

    public function test_admin_can_approve_booking(): void
    {
        $booking = Booking::factory()->pending()->create([
            'user_id' => $this->user->id,
            'room_id' => $this->room->id,
        ]);

        $response = $this->actingAs($this->admin)
            ->post(route('bookings.approve', $booking), [
                'admin_notes' => 'Approved for team meeting',
            ]);

        $response->assertRedirect();
        $this->assertDatabaseHas('bookings', [
            'id' => $booking->id,
            'status' => 'approved',
            'approved_by' => $this->admin->id,
        ]);
    }

    public function test_admin_can_reject_booking(): void
    {
        $booking = Booking::factory()->pending()->create([
            'user_id' => $this->user->id,
            'room_id' => $this->room->id,
        ]);

        $response = $this->actingAs($this->admin)
            ->delete(route('bookings.reject', $booking), [
                'admin_notes' => 'Room is under maintenance',
            ]);

        $response->assertRedirect();
        $this->assertDatabaseHas('bookings', [
            'id' => $booking->id,
            'status' => 'rejected',
            'approved_by' => $this->admin->id,
        ]);
    }

    public function test_user_cannot_approve_booking(): void
    {
        $booking = Booking::factory()->pending()->create([
            'user_id' => $this->user->id,
            'room_id' => $this->room->id,
        ]);

        $response = $this->actingAs($this->user)
            ->post(route('bookings.approve', $booking));

        $response->assertForbidden();
    }

    public function test_dashboard_shows_correct_stats_for_admin(): void
    {
        // Create some test data
        Room::factory(3)->create();
        Booking::factory(2)->pending()->create();
        Booking::factory(1)->approved()->create();

        $response = $this->actingAs($this->admin)
            ->get(route('dashboard'));

        $response->assertOk();
        $response->assertInertia(fn ($assert) => $assert
            ->component('dashboard')
            ->has('stats')
            ->where('stats.total_rooms', 4) // 3 new + 1 from setUp
            ->where('stats.pending_bookings', 2)
        );
    }

    public function test_dashboard_shows_correct_stats_for_user(): void
    {
        // Clean up any existing bookings for this user first
        Booking::where('user_id', $this->user->id)->delete();
        
        // Create specific bookings for the user
        Booking::factory()->approved()->create(['user_id' => $this->user->id]);
        Booking::factory()->rejected()->create(['user_id' => $this->user->id]);
        Booking::factory()->pending()->create(['user_id' => $this->user->id]);

        $response = $this->actingAs($this->user)
            ->get(route('dashboard'));

        $response->assertOk();
        $response->assertInertia(fn ($assert) => $assert
            ->component('dashboard')
            ->has('stats')
            ->where('stats.my_bookings', 3)
            ->where('stats.pending_bookings', 1)
        );
    }

    public function test_rooms_index_page_works(): void
    {
        $response = $this->actingAs($this->user)
            ->get(route('rooms.index'));

        $response->assertOk();
        $response->assertInertia(fn ($assert) => $assert
            ->component('rooms/index')
            ->has('rooms.data')
        );
    }

    public function test_bookings_index_page_works(): void
    {
        $response = $this->actingAs($this->user)
            ->get(route('bookings.index'));

        $response->assertOk();
        $response->assertInertia(fn ($assert) => $assert
            ->component('bookings/index')
            ->has('bookings.data')
        );
    }

    public function test_booking_create_page_works(): void
    {
        $response = $this->actingAs($this->user)
            ->get(route('bookings.create'));

        $response->assertOk();
        $response->assertInertia(fn ($assert) => $assert
            ->component('bookings/create')
            ->has('rooms')
        );
    }
}