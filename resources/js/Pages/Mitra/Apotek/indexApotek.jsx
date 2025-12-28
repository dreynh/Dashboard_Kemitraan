import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Link, useForm } from '@inertiajs/react';

export default function IndexApotek({ apoteks }) {
    const { delete: destroy } = useForm();

    const handleDelete = (id) => {
        if (confirm("Yakin ingin menghapus data Apotek ini?")) {
            destroy(route('apotek.destroy', id));
        }
    };

    return (
        <AuthenticatedLayout header="Daftar Apotek">
            <div className="flex justify-between items-center mb-4">
                <Link
                    href={route('apotek.create')}
                    className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700"
                >
                    + Add New Apotek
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
                        <th className="border px-4 py-2">Tanggal Akhir</th>
                        <th className="border px-4 py-2">Resume</th>
                        <th className="border px-4 py-2">Dokumen PKS</th>
                        <th className="border px-4 py-2">Dokumen Lainnya</th>
                        <th className="border px-4 py-2">Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    {apoteks.length > 0 ? (
                        apoteks.map((a, index) => (
                            <tr key={a.id}>
                                <td className="border px-4 py-2">{index + 1}</td>
                                <td className="border px-4 py-2">{a.mitra}</td>
                                <td className="border px-4 py-2">{a.tanggal_akhir}</td>
                                <td className="border px-4 py-2">{a.resume}</td>

                                <td className="border px-4 py-2">
                                    {a.file_pks ? (
                                        <a href={`/storage/${a.file_pks}`} target="_blank" className="text-blue-600 underline">
                                            Lihat
                                        </a>
                                    ) : "-"}
                                </td>

                                <td className="border px-4 py-2">
                                    {a.file_lainnya ? (
                                        <a href={`/storage/${a.file_lainnya}`} target="_blank" className="text-blue-600 underline">
                                            Lihat
                                        </a>
                                    ) : "-"}
                                </td>

                                <td className="border px-4 py-2 space-x-2">
                                    <Link
                                        href={route('apotek.show', a.id)}
                                        className="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
                                    >
                                        View
                                    </Link>
                                    <Link
                                        href={route('apotek.edit', a.id)}
                                        className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600"
                                    >
                                        Edit
                                    </Link>
                                    <button
                                        onClick={() => handleDelete(a.id)}
                                        className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="7" className="text-center py-4">
                                Belum ada data
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </AuthenticatedLayout>
    );
}
