<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard Mitra</title>
    @vite('resources/css/app.css')
</head>
<body class="flex h-screen bg-gray-100">

    <!-- Sidebar -->
    <aside class="w-64 bg-red-700 text-white flex flex-col">
        <div class="p-4 font-bold text-xl border-b border-red-600">
            Mitra Dashboard
        </div>
        <nav class="flex-1 p-4 space-y-2">
            <a href="{{ route('dashboard') }}" class="block px-3 py-2 rounded hover:bg-red-600">📊 Dashboard</a>
            <a href="{{ route('mitra.index') }}" class="block px-3 py-2 rounded hover:bg-red-600">🏥 Mitra</a>
            <a href="#" class="block px-3 py-2 rounded hover:bg-red-600">📈 Monitoring</a>
        </nav>
        <div class="p-4 border-t border-red-600">
            <button class="w-full bg-red-600 px-3 py-2 rounded">Logout</button>
        </div>
    </aside>

    <!-- Main content -->
    <main class="flex-1 flex flex-col">
        <!-- Header -->
        <header class="bg-white shadow p-4 flex justify-between items-center">
            <h1 class="text-xl font-bold">@yield('title')</h1>
            <span class="text-gray-600">👤 Admin</span>
        </header>

        <!-- Content -->
        <section class="p-6 flex-1 overflow-y-auto">
            @yield('content')
        </section>
    </main>

</body>
</html>
