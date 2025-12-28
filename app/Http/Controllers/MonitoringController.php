<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Carbon\Carbon;
use App\Models\KlinikUtama;
use App\Models\Apotek;
use App\Models\Laboratorium;
use App\Models\Homecare;
use App\Models\RumahSakit;
use App\Models\Tpku;

class MonitoringController extends Controller
{
    public function index()
    {
        // =====================
        // AMBIL SEMUA DATA
        // =====================
        $allMitra = collect()
            ->merge($this->mapMitra(KlinikUtama::all(), 'Klinik Utama'))
            ->merge($this->mapMitra(Apotek::all(), 'Apotek'))
            ->merge($this->mapMitra(Laboratorium::all(), 'Laboratorium'))
            ->merge($this->mapMitra(Homecare::all(), 'Homecare'))
            ->merge($this->mapMitra(RumahSakit::all(), 'Rumah Sakit'))
            ->merge($this->mapMitra(Tpku::all(), 'TPKU'));

        // =====================
        // GROUP BY BULAN
        // =====================
        $groupedByMonth = $allMitra
            ->filter(fn ($item) => $item['tanggal_akhir']) // aman
            ->groupBy(function ($item) {
                return Carbon::parse($item['tanggal_akhir'])
                    ->locale('id')
                    ->translatedFormat('F'); // Januari, Februari, dst
            })
            ->sortKeys();

        return Inertia::render('Monitoring/indexMonitor', [
            'monthlyData' => $groupedByMonth
        ]);
    }

    // =====================
    // NORMALISASI DATA
    // =====================
    private function mapMitra($collection, $type)
    {
        return $collection->map(function ($item) use ($type) {
            return [
                'nama' => $item->mitra ?? $item->nama ?? '-',
                'jenis' => $type,
                'tanggal_akhir' => $item->tanggal_akhir,
                'notif' => $item->notif,
                'progres' => $item->progres,
            ];
        });
    }
}
