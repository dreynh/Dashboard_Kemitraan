<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Homecare;
use Inertia\Inertia;

class HomecareController extends Controller
{
    public function index()
    {
        $homecares = Homecare::all();
        return Inertia::render('Mitra/Homecare/indexHomecare', [
            'homecares' => $homecares
        ]);
    }

    public function create()
    {
        return Inertia::render('Mitra/Homecare/createHomecare');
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
            'notif' => 'nullable|string',
            'progres' => 'nullable|string',
            'ket_progres' => 'nullable|string',
            'file_pks_induk' => 'nullable|string',
            'file_amd1' => 'nullable|string',
            'file_amd2' => 'nullable|string',
            'file_sideletter' => 'nullable|string',
            'resume' => 'nullable|string',
        ]);

        Homecare::create($validated);

        return redirect()->route('homecare.index');
    }

    public function show(Homecare $homecare)
    {
        return Inertia::render('Mitra/Homecare/showHomecare', [
            'homecare' => $homecare
        ]);
    }

    public function edit(Homecare $homecare)
    {
        return Inertia::render('Mitra/Homecare/editHomecare', [
            'homecare' => $homecare
        ]);
    }

    public function update(Request $request, Homecare $homecare)
    {
        $validated = $request->validate([
            'mitra' => 'required|string|max:255',
            'kota' => 'nullable|string|max:255',
            'provinsi' => 'nullable|string|max:255',
            'alamat' => 'nullable|string',
            'tanggal_awal' => 'nullable|date',
            'tanggal_akhir' => 'nullable|date',
            'sisa_pks' => 'nullable|integer',
            'notif' => 'nullable|string',
            'progres' => 'nullable|string',
            'ket_progres' => 'nullable|string',
            'file_pks_induk' => 'nullable|string',
            'file_amd1' => 'nullable|string',
            'file_amd2' => 'nullable|string',
            'file_sideletter' => 'nullable|string',
            'resume' => 'nullable|string',
        ]);

        $homecare->update($validated);

        return redirect()->route('homecare.index');
    }

    public function destroy(Homecare $homecare)
    {
        $homecare->delete();
        return redirect()->route('homecare.index');
    }
}
