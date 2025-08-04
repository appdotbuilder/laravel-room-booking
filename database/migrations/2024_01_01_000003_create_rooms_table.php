<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('rooms', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->text('description')->nullable();
            $table->string('location');
            $table->json('facilities')->nullable()->comment('JSON array of facilities like WiFi, Projector, etc.');
            $table->integer('capacity')->comment('Maximum number of people');
            $table->boolean('is_active')->default(true)->comment('Whether the room is available for booking');
            $table->timestamps();
            
            // Indexes for performance
            $table->index('name');
            $table->index('location');
            $table->index('is_active');
            $table->index(['is_active', 'created_at']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('rooms');
    }
};