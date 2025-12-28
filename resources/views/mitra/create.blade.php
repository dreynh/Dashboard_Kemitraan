<!DOCTYPE html>
<html>
<head>
    <title>Tambah Mitra</title>
</head>
<body>
    <h1>Tambah Mitra</h1>
    <form action="{{ route('mitra.store') }}" method="POST">
        @csrf
        Nama: <input type="text" name="nama"><br>
        Alamat: <input type="text" name="alamat"><br>
        Telepon: <input type="text" name="telepon"><br>
        <button type="submit">Simpan</button>
    </form>
</body>
</html>
