{{-- resources/views/dashboard.blade.php --}}
@extends('layouts.app')

@section('content')
<div class="flex h-screen bg-gray-100">
    {{-- Sidebar --}}
    <aside class="w-64 bg-red-800 text-white">
        <div class="p-4 text-xl font-bold">Yakes Telkom</div>
        <nav class="mt-4">
            <ul>
                <li class="px-4 py-2 bg-red-600 rounded-r-full">Dashboard</li>
                <li class="px-4 py-2 hover:bg-red-700">Monitoring</li>
                <li class="px-4 py-2 text-gray-300 font-bold mt-4">MITRA</li>
                <li class="px-4 py-2 hover:bg-red-700">Rumah Sakit</li>
                <li class="px-4 py-2 hover:bg-red-700">Klinik Utama</li>
                <li class="px-4 py-2 hover:bg-red-700">Apotek</li>
                <li class="px-4 py-2 hover:bg-red-700">Laboratorium</li>
                <li class="px-4 py-2 hover:bg-red-700">Homecare</li>
                <li class="px-4 py-2 hover:bg-red-700">Optik</li>
                <li class="px-4 py-2 hover:bg-red-700">Tekniker Gigi</li>
            </ul>
        </nav>
    </aside>

    {{-- Main Content --}}
    <main class="flex-1 p-6">
        <h1 class="text-2xl font-bold mb-6">Dashboard - Resume Mitra</h1>

        {{-- Cards --}}
        <div class="grid grid-cols-4 gap-4 mb-6">
            <div class="bg-white p-4 rounded-2xl shadow text-center">
                <p class="text-gray-600">Total RS</p>
                <p class="text-2xl font-bold text-red-700">12</p>
            </div>
            <div class="bg-white p-4 rounded-2xl shadow text-center">
                <p class="text-gray-600">Total Klinik</p>
                <p class="text-2xl font-bold text-red-700">8</p>
            </div>
            <div class="bg-white p-4 rounded-2xl shadow text-center">
                <p class="text-gray-600">Total Apotek</p>
                <p class="text-2xl font-bold text-red-700">15</p>
            </div>
            <div class="bg-white p-4 rounded-2xl shadow text-center">
                <p class="text-gray-600">Total Lab</p>
                <p class="text-2xl font-bold text-red-700">6</p>
            </div>
        </div>

        {{-- Charts --}}
        <div class="grid grid-cols-2 gap-4">
            <div class="bg-white p-4 rounded-2xl shadow">
                <h2 class="text-gray-700 font-bold mb-2">Status PKS</h2>
                <canvas id="statusChart"></canvas>
            </div>
            <div class="bg-white p-4 rounded-2xl shadow">
                <h2 class="text-gray-700 font-bold mb-2">Distribusi Mitra</h2>
                <canvas id="distribusiChart"></canvas>
            </div>
        </div>
    </main>
</div>
@endsection

@section('scripts')
<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
<script>
    // Donut Chart (Status PKS)
    const ctx1 = document.getElementById('statusChart');
    new Chart(ctx1, {
        type: 'doughnut',
        data: {
            labels: ['Aktif', 'Akan Habis', 'Tidak Aktif'],
            datasets: [{
                data: [10, 3, 2],
                backgroundColor: ['#b91c1c', '#f87171', '#d1d5db'],
            }]
        }
    });

    // Bar Chart (Distribusi Mitra)
    const ctx2 = document.getElementById('distribusiChart');
    new Chart(ctx2, {
        type: 'bar',
        data: {
            labels: ['RS', 'Klinik', 'Apotek', 'Laboratorium', 'Homecare', 'Optik', 'Tekniker Gigi'],
            datasets: [{
                label: 'Jumlah',
                data: [12, 8, 15, 6, 5, 4, 3],
                backgroundColor: '#b91c1c'
            }]
        },
        options: {
            scales: {
                y: { beginAtZero: true }
            }
        }
    });
</script>
@endsection
