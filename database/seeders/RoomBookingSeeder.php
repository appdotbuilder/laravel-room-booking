<?php

namespace Database\Seeders;

use App\Models\Booking;
use App\Models\Room;
use App\Models\User;
use Illuminate\Database\Seeder;

class RoomBookingSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create admin user
        $admin = User::factory()->admin()->create([
            'name' => 'Admin User',
            'email' => 'admin@example.com',
        ]);

        // Create regular users
        $users = User::factory(10)->create();

        // Create rooms
        $rooms = Room::factory(8)->create();

        // Create bookings
        Booking::factory(30)->create();
        
        // Create some specific bookings for demonstration
        Booking::factory()->pending()->create([
            'user_id' => $users->random()->id,
            'room_id' => $rooms->random()->id,
            'booking_date' => today()->addDays(1),
            'start_time' => '09:00',
            'end_time' => '11:00',
            'purpose' => 'Team meeting to discuss project milestones',
        ]);

        Booking::factory()->approved()->create([
            'user_id' => $users->random()->id,
            'room_id' => $rooms->random()->id,
            'booking_date' => today()->addDays(2),
            'start_time' => '14:00',
            'end_time' => '16:00',
            'purpose' => 'Client presentation for new product launch',
            'approved_by' => $admin->id,
        ]);

        Booking::factory()->rejected()->create([
            'user_id' => $users->random()->id,
            'room_id' => $rooms->random()->id,
            'booking_date' => today()->subDays(1),
            'start_time' => '10:00',
            'end_time' => '12:00',
            'purpose' => 'Workshop on team building activities',
            'admin_notes' => 'Room was already booked for maintenance during this time.',
            'approved_by' => $admin->id,
        ]);
    }
}