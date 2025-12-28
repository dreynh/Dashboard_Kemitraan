<!DOCTYPE html>
<html>
<head>
    <title>Daftar Mitra</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body class="container mt-5">
    <h1 class="mb-4">Daftar Mitra</h1>

    <table class="table table-bordered">
        <thead>
            <tr>
                <th>ID</th>
                <th>Nama</th>
                <th>Email</th>
                <th>Telepon</th>
                <th>Alamat</th>
                <th>Perusahaan</th>
            </tr>
        </thead>
        <tbody>
            @foreach($mitras as $mitra)
            <tr>
                <td>{{ $mitra->id }}</td>
                <td>{{ $mitra->nama }}</td>
                <td>{{ $mitra->email }}</td>
                <td>{{ $mitra->telepon }}</td>
                <td>{{ $mitra->alamat }}</td>
                <td>{{ $mitra->perusahaan }}</td>
            </tr>
            @endforeach
        </tbody>
    </table>
</body>
</html>
