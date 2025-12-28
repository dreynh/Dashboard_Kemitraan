<?php

namespace App\Http\Controllers;

use App\Models\Laboratorium;
use Illuminate\Http\Request;
use Inertia\Inertia;

class LaboratoriumController extends Controller
{
    public function index()
    {
        $laboratoriums = Laboratorium::all();
        return Inertia::render('Mitra/Laboratorium/indexLab', [
            'laboratoriums' => $laboratoriums,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Mitra/Laboratorium/createLab');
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

        Laboratorium::create($validated);

        return redirect()->route('laboratorium.index')->with('success', 'Data Laboratorium berhasil ditambahkan.');
    }

    public function show(Laboratorium $laboratorium)
    {
        return Inertia::render('Mitra/Laboratorium/showLab', [
            'laboratorium' => $laboratorium
        ]);
    }

   
    public function edit(Laboratorium $laboratorium)
    {
        return Inertia::render('Mitra/Laboratorium/editLab', [
            'laboratorium' => $laboratorium,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Laboratorium $laboratorium)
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
        $laboratorium->update($validated);

        return redirect()->route('laboratorium.index')->with('success', 'Data Laboratorium berhasil diperbarui.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Laboratorium $laboratorium)
    {
        $laboratorium->delete();

        return redirect()->route('laboratorium.index')->with('success', 'Data Laboratorium berhasil dihapus.');
    }
}
