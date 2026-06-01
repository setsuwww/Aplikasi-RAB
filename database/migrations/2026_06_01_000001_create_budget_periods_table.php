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
        Schema::create('budget_periods', function (Blueprint $iv) {
            $iv->id();
            $iv->string('name');
            $iv->integer('month');
            $iv->integer('year');
            $iv->date('start_date');
            $iv->date('end_date');
            $iv->enum('status', ['draft', 'active', 'closed'])->default('draft');
            $iv->timestamps();

            // Prevent duplicate periods for the same month and year
            $iv->unique(['month', 'year']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('budget_periods');
    }
};
