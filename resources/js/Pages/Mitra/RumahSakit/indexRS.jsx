import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Link, useForm } from '@inertiajs/react';

export default function IndexRS({ rumahSakits }) {
    const { delete: destroy } = useForm();

    const handleDelete = (id) => {
        if (confirm("Yakin ingin menghapus data ini?")) {
            destroy(route('rumah-sakit.destroy', id));
        }
    };

    return (
        <AuthenticatedLayout header="Daftar Rumah Sakit">
            <div className="flex justify-between items-center mb-4">
                <Link
                    href={route('rumah-sakit.create')}
                    className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700"
                >
                    + Add New Mitra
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
                        <th className="border px-4 py-2">Dokumen AMD I</th>
                        <th className="border px-4 py-2">Dokumen AMD II</th>
                        <th className="border px-4 py-2">Dokumen Lainnya</th>
                        <th className="border px-4 py-2">Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    {rumahSakits.length > 0 ? (
                        rumahSakits.map((rs) => (
                            <tr key={rs.id}>
                                <td className="border px-4 py-2">{rs.no}</td>
                                <td className="border px-4 py-2">{rs.mitra}</td>
                                <td className="border px-4 py-2">{rs.tanggal_akhir}</td>
                                <td className="border px-4 py-2">{rs.resume}</td>
                                <td className="border px-4 py-2">
                                    {rs.file_pks_induk ? (
                                        <a href={`/storage/${rs.file_pks_induk}`} target="_blank" className="text-blue-600 underline">
                                        Lihat 
                                        </a>
                                    ) : "-"}
                                </td>

                                <td className="border px-4 py-2">
                                    {rs.file_amd1 ? (
                                        <a href={`/storage/${rs.file_amd1}`} target="_blank" className="text-blue-600 underline">
                                        Lihat
                                        </a>
                                    ) : "-"}
                                </td>

                                <td className="border px-4 py-2">
                                    {rs.file_amd2 ? (
                                        <a href={`/storage/${rs.file_amd2}`} target="_blank" className="text-blue-600 underline">
                                        Lihat
                                        </a>
                                    ) : "-"}
                                </td>

                                <td className="border px-4 py-2">
                                    {rs.file_sideletter ? (
                                        <a href={`/storage/${rs.file_sideletter}`} target="_blank" className="text-blue-600 underline">
                                        Lihat
                                        </a>
                                    ) : "-"}
                                </td>
                                <td className="border px-4 py-2 space-x-2">
                                    {/* View */}
                                    <Link
                                        href={route('rumah-sakit.show', rs.id)}
                                        className="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
                                    >
                                        View
                                    </Link>
                                    {/* Edit */}
                                    <Link
                                        href={route('rumah-sakit.edit', rs.id)}
                                        className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600"
                                    >
                                        Edit
                                    </Link>
                                    {/* Delete */}
                                    <button
                                        onClick={() => handleDelete(rs.id)}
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
