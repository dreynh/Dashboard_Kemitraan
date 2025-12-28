<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\KlinikUtama;
use Inertia\Inertia;

class KlinikUtamaController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $klinik_utamas = KlinikUtama::all();

        return Inertia::render('Mitra/KlinikUtama/indexKU', [
            'klinik_utamas' => $klinik_utamas
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Mitra/KlinikUtama/createKU');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
        'no' => 'nullable|integer',
        'mitra' => 'required|string|max:255',
        'kota' => 'nullable|string|max:255',
        'provinsi' => 'nullable|string|max:255',
        'alamat' => 'nullable|string',
        'tanggal_awal' => 'nullable|date',
        'tanggal_akhir' => 'nullable|date',
        'sisa_pks' => 'nullable|integer',
        'notif' => 'nullable|string|max:255',
        'progres' => 'nullable|string|max:255',
        'ket_progres' => 'nullable|string',
        'file_pks_induk' => 'nullable|string',
        'file_amd1' => 'nullable|string',
        'file_amd2' => 'nullable|string',
        'file_sideletter' => 'nullable|string',
        'resume' => 'nullable|string',
    ]);

    \App\Models\KlinikUtama::create($validated);

    return redirect()->route('klinik-utama.index')->with('success', 'Klinik Utama berhasil ditambahkan!');
    }

    /**
     * Display the specified resource.
     */
    public function show(KlinikUtama $klinik_utama)
    {
        return Inertia::render('Mitra/KlinikUtama/showKU', [
            'klinik_utama' => $klinik_utama
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(KlinikUtama $klinik_utama)
    {
        return Inertia::render('Mitra/KlinikUtama/editKU', [
            'klinik_utama' => $klinik_utama
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, KlinikUtama $klinik_utama)
    {
        $validated = $request->validate([
            'mitra' => 'required|string|max:255',
            'kota' => 'nullable|string|max:255',
            'provinsi' => 'nullable|string|max:255',
            'alamat' => 'nullable|string',
            'tanggal_awal' => 'nullable|date',
            'tanggal_akhir' => 'nullable|date|after_or_equal:tanggal_awal',
            'sisa_pks' => 'nullable|integer',
            'notif' => 'nullable|string|max:255',
            'progres' => 'nullable|string|max:255',
            'ket_progres' => 'nullable|string',
            'file_pks_induk' => 'nullable|string|max:255',
            'file_amd1' => 'nullable|string|max:255',
            'file_amd2' => 'nullable|string|max:255',
            'file_sideletter' => 'nullable|string|max:255',
            'resume' => 'nullable|string',
        ]);

        foreach (['file_pks_induk', 'file_amd1', 'file_amd2', 'file_sideletter'] as $field) {
            if (empty($validated[$field])) {
                unset($validated[$field]);
            }
        }

        $klinik_utama->update($request->all());

        return redirect()->route('klinik-utama.index')->with('success', 'Data Klinik Utama berhasil diperbarui');

    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(KlinikUtama $klinik_utama)
    {
        $klinik_utama->delete();

        return redirect()->route('klinik-utama.index')->with('success', 'Data Klinik Utama berhasil dihapus');
    }
}
