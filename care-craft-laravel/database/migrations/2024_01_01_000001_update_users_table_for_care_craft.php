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
        // Check if users table exists and modify it
        if (Schema::hasTable('users')) {
            Schema::table('users', function (Blueprint $table) {
                // Add columns that don't exist yet
                if (!Schema::hasColumn('users', 'phone')) {
                    $table->string('phone', 20)->nullable()->after('email');
                }
                if (!Schema::hasColumn('users', 'balance')) {
                    $table->decimal('balance', 15, 2)->default(0)->after('phone');
                }
                if (!Schema::hasColumn('users', 'password_hash')) {
                    // Rename password to password_hash to match existing schema
                    if (Schema::hasColumn('users', 'password')) {
                        $table->renameColumn('password', 'password_hash');
                    }
                }
            });
        } else {
            // Create users table if it doesn't exist
            Schema::create('users', function (Blueprint $table) {
                $table->id();
                $table->string('name', 255);
                $table->string('email', 255)->unique();
                $table->string('phone', 20)->nullable();
                $table->decimal('balance', 15, 2)->default(0);
                $table->string('password_hash', 255);
                $table->timestamps();
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            if (Schema::hasColumn('users', 'phone')) {
                $table->dropColumn('phone');
            }
            if (Schema::hasColumn('users', 'balance')) {
                $table->dropColumn('balance');
            }
            if (Schema::hasColumn('users', 'password_hash')) {
                $table->renameColumn('password_hash', 'password');
            }
        });
    }
};
