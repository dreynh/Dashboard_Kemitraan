<?php

namespace App\Http\Controllers;

use App\Models\Apotek;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ApotekController extends Controller
{
    public function index()
    {
        $apoteks = Apotek::all();
        return Inertia::render('Mitra/Apotek/indexApotek', [
            'apoteks' => $apoteks
        ]);
    }

    public function create()
    {
        return Inertia::render('Mitra/Apotek/createApotek');
    }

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

        Apotek::create($validated);

        return redirect()->route('apotek.index');
    }

    public function show(Apotek $apotek)
    {
        return Inertia::render('Mitra/Apotek/showApotek', [
            'apotek' => $apotek
        ]);
    }

    public function edit(Apotek $apotek)
    {
        return Inertia::render('Mitra/Apotek/editApotek', [
            'apotek' => $apotek
        ]);
    }

    public function update(Request $request, Apotek $apotek)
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

        $apotek->update($validated);

        return redirect()->route('apotek.index');
    }

    public function destroy(Apotek $apotek)
    {
        $apotek->delete();
        return redirect()->route('apotek.index');
    }
}
