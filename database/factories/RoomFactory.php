<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Room>
 */
class RoomFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $facilities = [
            'WiFi',
            'Projector',
            'Whiteboard',
            'Air Conditioning',
            'Video Conferencing',
            'Sound System',
            'Flip Chart',
            'Coffee Machine',
        ];

        return [
            'name' => $this->faker->randomElement([
                'Conference Room A',
                'Meeting Room B',
                'Boardroom',
                'Training Room',
                'Presentation Hall',
                'Team Room',
                'Executive Suite',
                'Workshop Space',
            ]),
            'description' => $this->faker->sentence(10),
            'location' => $this->faker->randomElement([
                '1st Floor, East Wing',
                '2nd Floor, West Wing',
                '3rd Floor, Central',
                'Ground Floor, North',
                '4th Floor, South Wing',
            ]),
            'facilities' => $this->faker->randomElements($facilities, random_int(2, 5)),
            'capacity' => $this->faker->numberBetween(2, 50),
            'is_active' => $this->faker->boolean(90), // 90% chance of being active
        ];
    }

    /**
     * Indicate that the room is inactive.
     */
    public function inactive(): static
    {
        return $this->state(fn (array $attributes) => [
            'is_active' => false,
        ]);
    }
}