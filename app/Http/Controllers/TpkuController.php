<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Tpku;
use Inertia\Inertia;

class TpkuController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $tpkus = Tpku::all();

        return Inertia::render('Mitra/TPKU/indexTPKU', [
            'tpkus' => $tpkus
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Mitra/TPKU/createTPKU');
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

    \App\Models\Tpku::create($validated);

    return redirect()->route('tpku.index')->with('success', 'TPKU berhasil ditambahkan!');
    }

    /**
     * Display the specified resource.
     */
    public function show(Tpku $tpku)
    {
        return Inertia::render('Mitra/TPKU/showTPKU', [
            'tpku' => $tpku
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Tpku $tpku)
    {
        return Inertia::render('Mitra/TPKU/editTPKU', [
            'tpku' => $tpku
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Tpku $tpku)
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

        $tpku->update($validated);

        return redirect()->route('tpku.index')
                         ->with('success', 'Data TPKU berhasil diperbarui!');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Tpku $tpku)
    {
        $tpku->delete();

        return redirect()->route('tpku.index')
                         ->with('success', 'Data TPKU berhasil dihapus!');
    }
}
