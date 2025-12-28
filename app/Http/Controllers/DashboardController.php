<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Models\KlinikUtama;
use App\Models\Apotek;
use App\Models\Laboratorium;
use App\Models\Homecare;
use App\Models\RumahSakit;
use App\Models\Tpku;

class DashboardController extends Controller
{
    public function index()
    {
        // =====================
        // AMBIL DATA + TAMBAH JENIS
        // =====================
        $kliniks = KlinikUtama::all()->map(fn ($i) => [
            ...$i->toArray(),
            'jenis_mitra' => 'Klinik Utama',
        ]);

        $apoteks = Apotek::all()->map(fn ($i) => [
            ...$i->toArray(),
            'jenis_mitra' => 'Apotek',
        ]);

        $labs = Laboratorium::all()->map(fn ($i) => [
            ...$i->toArray(),
            'jenis_mitra' => 'Laboratorium',
        ]);

        $homecares = Homecare::all()->map(fn ($i) => [
            ...$i->toArray(),
            'jenis_mitra' => 'Homecare',
        ]);

        $rss = RumahSakit::all()->map(fn ($i) => [
            ...$i->toArray(),
            'jenis_mitra' => 'Rumah Sakit',
        ]);

        $tpkus = Tpku::all()->map(fn ($i) => [
            ...$i->toArray(),
            'jenis_mitra' => 'TPKU',
        ]);


        // =====================
        // GABUNG SEMUA
        // =====================
        $allMitra = collect()
            ->merge($kliniks)
            ->merge($apoteks)
            ->merge($labs)
            ->merge($homecares)
            ->merge($rss)
            ->merge($tpkus);

        // =====================
        // STATUS PKS (PIE)
        // =====================
        $statusData = [
            ['name' => 'Aktif', 'value' => $allMitra->where('notif', 'AKTIF')->count()],
            ['name' => 'Akan Habis', 'value' => $allMitra->where('notif', 'PROSES PERPANJANG')->count()],
            ['name' => 'Tidak Aktif', 'value' => $allMitra->where('notif', 'EXPIRED')->count()],
        ];

        // =====================
        // KELOMPOK MITRA (PIE)
        // =====================
        $distribusiData = [
            ['name' => 'Rumah Sakit', 'value' => $rss->count()],
            ['name' => 'Klinik Utama', 'value' => $kliniks->count()],
            ['name' => 'Apotek', 'value' => $apoteks->count()],
            ['name' => 'Laboratorium', 'value' => $labs->count()],
            ['name' => 'Homecare', 'value' => $homecares->count()],
            ['name' => 'TPKU', 'value' => $tpkus->count()],
        ];

        // =====================
        // PROGRESS PKS (PIE)
        // =====================
        $progressData = $allMitra
            ->groupBy('progres')
            ->map(fn ($items, $key) => [
                'name' => $key ?? 'Belum Diisi',
                'value' => $items->count()
            ])
            ->values();

        // =====================
        // TABEL RESUME
        // =====================
        $resumeTable = $allMitra
            ->sortBy('tanggal_akhir')
            ->take(15)
            ->values();

        return Inertia::render('Dashboard', [
            'statusData' => $statusData,
            'distribusiData' => $distribusiData,
            'progressData' => $progressData,
            'resumeTable' => $resumeTable,
        ]);
    }
}
