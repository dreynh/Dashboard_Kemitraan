<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Mitra;

class MitraSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
         Mitra::create([
            'nama' => 'PT Nusantara Jaya',
            'email' => 'info@nusantarajaya.com',
            'telepon' => '08123456789',
            'alamat' => 'Jl. Merdeka No. 123, Bandung',
            'perusahaan' => 'Nusantara Jaya',
        ]);

        Mitra::create([
            'nama' => 'CV Mitra Bersama',
            'email' => 'contact@mitrabersama.com',
            'telepon' => '08129876543',
            'alamat' => 'Jl. Asia Afrika No. 45, Bandung',
            'perusahaan' => 'Mitra Bersama',
        ]);
    }
}
