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
        Schema::create('approved_students', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('parent_id');
            $table->string('first_name');
            $table->string('last_name');   
            $table->string('middle_name');
            $table->string('email')->unique();
            $table->date('birthday');
            $table->string('course');
            $table->string('status');
            $table->timestamps();

        });
        
        DB::statement('ALTER TABLE approved_students AUTO_INCREMENT = 25001;');
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('approved_students');
    }
};
