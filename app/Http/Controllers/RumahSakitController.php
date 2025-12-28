<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\RumahSakit;
use Inertia\Inertia;

class RumahSakitController extends Controller
{
    public function index()
    {
        $rumahSakits = RumahSakit::all();

        return Inertia::render('Mitra/RumahSakit/indexRS', [
            'rumahSakits' => $rumahSakits
        ]);
    }

    public function create()
    {
        return Inertia::render('Mitra/RumahSakit/createRS');
    }

    public function store(Request $request)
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

        RumahSakit::create($validated);

        return redirect()->route('rumah-sakit.index')
                         ->with('success', 'Data Rumah Sakit berhasil ditambahkan!');
    }

    public function show(RumahSakit $rumahSakit)
    {
        return Inertia::render('Mitra/RumahSakit/showRS', [
            'rumahSakit' => $rumahSakit
        ]);
    }

    public function edit(RumahSakit $rumahSakit)
    {
        return Inertia::render('Mitra/RumahSakit/editRS', [
            'rumahSakit' => $rumahSakit
        ]);
    }

    public function update(Request $request, RumahSakit $rumahSakit)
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

        $rumahSakit->update($validated);

        return redirect()->route('rumah-sakit.index')
                         ->with('success', 'Data Rumah Sakit berhasil diperbarui!');
    }

    public function destroy(RumahSakit $rumahSakit)
    {
        $rumahSakit->delete();

        return redirect()->route('rumah-sakit.index')
                         ->with('success', 'Data Rumah Sakit berhasil dihapus!');
    }
}
