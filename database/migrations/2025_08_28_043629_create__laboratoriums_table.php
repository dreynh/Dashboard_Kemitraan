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
        Schema::create('laboratoriums', function (Blueprint $table) {
            $table->id();
            $table->integer('no')->nullable();
            $table->string('mitra');
            $table->string('kota')->nullable();
            $table->string('provinsi')->nullable();
            $table->text('alamat')->nullable();
            $table->date('tanggal_awal')->nullable();
            $table->date('tanggal_akhir')->nullable();
            $table->integer('sisa_pks')->nullable();
            $table->string('notif')->nullable();
            $table->string('progres')->nullable();
            $table->text('ket_progres')->nullable();
            $table->string('file_pks_induk')->nullable();
            $table->string('file_amd1')->nullable();
            $table->string('file_amd2')->nullable();
            $table->string('file_sideletter')->nullable();
            $table->text('resume')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('_laboratoriums');
    }
};
