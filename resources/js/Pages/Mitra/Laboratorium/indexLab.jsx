import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Link, useForm } from '@inertiajs/react';

export default function IndexLaboratorium({ laboratoriums }) {
    const { delete: destroy } = useForm();

    const handleDelete = (id) => {
        if (confirm("Yakin ingin menghapus Laboratorium ini?")) {
            destroy(route('laboratorium.destroy', id));
        }
    };

    return (
        <AuthenticatedLayout header="Daftar Laboratorium">
            <div className="flex justify-between items-center mb-4">
                <Link
                    href={route('laboratorium.create')}
                    className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700"
                >
                    + Tambah Laboratorium
                </Link>
                <input
                    type="text"
                    placeholder="Search..."
                    className="border rounded-md px-3 py-2"
                />
            </div>

            <table className="w-full border border-gray-300">
                <thead className="bg-red-700 text-white">
                    <tr>
                        <th className="border px-4 py-2">No</th>
                        <th className="border px-4 py-2">Mitra</th>
                        <th className="border px-4 py-2">Kota</th>
                        <th className="border px-4 py-2">Provinsi</th>
                        <th className="border px-4 py-2">Tanggal Awal</th>
                        <th className="border px-4 py-2">Tanggal Akhir</th>
                        <th className="border px-4 py-2">Resume</th>
                        <th className="border px-4 py-2">Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    {laboratoriums.length > 0 ? (
                        laboratoriums.map((lab, index) => (
                            <tr key={lab.id}>
                                <td className="border px-4 py-2">{index + 1}</td>
                                <td className="border px-4 py-2">{lab.mitra}</td>
                                <td className="border px-4 py-2">{lab.kota}</td>
                                <td className="border px-4 py-2">{lab.provinsi}</td>
                                <td className="border px-4 py-2">{lab.tanggal_awal}</td>
                                <td className="border px-4 py-2">{lab.tanggal_akhir}</td>
                                <td className="border px-4 py-2">{lab.resume ?? '-'}</td>
                                <td className="border px-4 py-2 space-x-2">
                                    <Link
                                        href={route('laboratorium.show', lab.id)}
                                        className="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
                                    >
                                        View
                                    </Link>
                                    <Link
                                        href={route('laboratorium.edit', lab.id)}
                                        className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600"
                                    >
                                        Edit
                                    </Link>
                                    <button
                                        onClick={() => handleDelete(lab.id)}
                                        className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="8" className="text-center py-4">
                                Belum ada data
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </AuthenticatedLayout>
    );
}
