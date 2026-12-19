<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('shelf_books', function (Blueprint $table) {
            $table->id();

            $table->foreignId('user_id')
                ->constrained()
                ->cascadeOnDelete();

            $table->string('open_library_key');
            $table->string('title');
            $table->string('author')->nullable();
            $table->unsignedInteger('first_publish_year')->nullable();
            $table->unsignedBigInteger('cover_id')->nullable();

            $table->string('status')->default('want_to_read');
            $table->unsignedTinyInteger('rating')->nullable();
            $table->text('takeaway')->nullable();

            $table->timestamps();

            $table->unique(['user_id', 'open_library_key']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('shelf_books');
    }
};
