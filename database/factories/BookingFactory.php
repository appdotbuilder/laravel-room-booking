<?php

namespace Database\Factories;

use App\Models\Room;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Booking>
 */
class BookingFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $startHour = $this->faker->numberBetween(8, 17);
        $duration = $this->faker->numberBetween(1, 4);
        $endHour = min($startHour + $duration, 18);

        $status = $this->faker->randomElement(['pending', 'approved', 'rejected']);
        $approvedBy = null;
        $approvedAt = null;

        if ($status !== 'pending') {
            $admin = User::where('role', 'admin')->inRandomOrder()->first();
            if ($admin) {
                $approvedBy = $admin->id;
                $approvedAt = $this->faker->dateTimeBetween('-1 month', 'now');
            }
        }

        return [
            'user_id' => User::where('role', 'user')->inRandomOrder()->first()->id 
                ?? User::factory()->create(['role' => 'user'])->id,
            'room_id' => Room::inRandomOrder()->first()->id 
                ?? Room::factory()->create()->id,
            'booking_date' => $this->faker->dateTimeBetween('now', '+2 months'),
            'start_time' => sprintf('%02d:00', $startHour),
            'end_time' => sprintf('%02d:00', $endHour),
            'purpose' => $this->faker->sentence(8),
            'status' => $status,
            'admin_notes' => $status === 'rejected' 
                ? $this->faker->sentence(12)
                : ($this->faker->boolean(30) ? $this->faker->sentence(8) : null),
            'approved_by' => $approvedBy,
            'approved_at' => $approvedAt,
        ];
    }

    /**
     * Indicate that the booking is pending.
     */
    public function pending(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'pending',
            'admin_notes' => null,
            'approved_by' => null,
            'approved_at' => null,
        ]);
    }

    /**
     * Indicate that the booking is approved.
     */
    public function approved(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'approved',
            'approved_by' => User::where('role', 'admin')->inRandomOrder()->first()?->id,
            'approved_at' => $this->faker->dateTimeBetween('-1 week', 'now'),
        ]);
    }

    /**
     * Indicate that the booking is rejected.
     */
    public function rejected(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'rejected',
            'admin_notes' => $this->faker->sentence(12),
            'approved_by' => User::where('role', 'admin')->inRandomOrder()->first()?->id,
            'approved_at' => $this->faker->dateTimeBetween('-1 week', 'now'),
        ]);
    }
}