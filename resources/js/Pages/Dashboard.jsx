import { Head } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useState } from 'react';

export default function Dashboard({
    auth,
    statusData = [],
    distribusiData = [],
    progressData = [],
    resumeTable = []
}) {
    const COLORS = ["#22c55e", "#facc15", "#ef4444", "#3b82f6", "#a855f7"];

    const [search, setSearch] = useState('');
    const [filterMitra, setFilterMitra] = useState('Semua');

    const filteredTable = resumeTable.filter(item => {
        const matchSearch = item.mitra
            ?.toLowerCase()
            .includes(search.toLowerCase());

        const matchFilter =
            filterMitra === 'Semua' ||
            item.jenis_mitra === filterMitra;

        return matchSearch && matchFilter;
    });

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <h2 className="font-semibold text-xl text-gray-800 leading-tight">
                    Dashboard - Resume PKS Kesehatan Regional 3 Jawa Barat
                </h2>
            }
        >
            <Head title="Dashboard" />

            <div className="py-8">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-6">

                    {/* ================= CHART ================= */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Status PKS */}
                        <div className="bg-white p-6 rounded-lg shadow">
                            <h3 className="text-lg font-semibold mb-4">Status PKS</h3>
                            <ResponsiveContainer width="100%" height={250}>
                                <PieChart>
                                    <Pie
                                        data={statusData}
                                        cx="40%"
                                        cy="50%"
                                        outerRadius={80}
                                        dataKey="value"
                                        label={({ value }) => value}
                                    >
                                        {statusData.map((_, i) => (
                                            <Cell key={i} fill={COLORS[i % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                    <Legend layout="vertical" verticalAlign="middle" align="right" />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>

                        {/* Kelompok Mitra */}
                        <div className="bg-white p-6 rounded-lg shadow">
                            <h3 className="text-lg font-semibold mb-4">Kelompok Mitra</h3>
                            <ResponsiveContainer width="100%" height={250}>
                                <PieChart>
                                    <Pie
                                        data={distribusiData}
                                        cx="40%"
                                        cy="50%"
                                        outerRadius={80}
                                        dataKey="value"
                                        label={({ value }) => value}
                                    >
                                        {distribusiData.map((_, i) => (
                                            <Cell key={i} fill={COLORS[i % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                    <Legend layout="vertical" verticalAlign="middle" align="right" />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>

                        {/* Progress PKS */}
                        <div className="bg-white p-6 rounded-lg shadow">
                            <h3 className="text-lg font-semibold mb-4">Progress PKS</h3>
                            <ResponsiveContainer width="100%" height={250}>
                                <PieChart>
                                    <Pie
                                        data={progressData}
                                        cx="40%"
                                        cy="50%"
                                        outerRadius={80}
                                        dataKey="value"
                                        label={({ value }) => value}
                                    >
                                        {progressData.map((_, i) => (
                                            <Cell key={i} fill={COLORS[i % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                    <Legend layout="vertical" verticalAlign="middle" align="right" />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* ================= FILTER ================= */}
                    <div className="flex justify-between items-center">
                        <input
                            type="text"
                            placeholder="Cari nama mitra..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="border rounded-md px-3 py-2 w-1/3"
                        />

                        <select
                            value={filterMitra}
                            onChange={(e) => setFilterMitra(e.target.value)}
                            className="border rounded-md px-3 py-2"
                        >
                            <option value="Semua">Semua Mitra</option>
                            <option value="Klinik Utama">Klinik Utama</option>
                            <option value="Rumah Sakit">Rumah Sakit</option>
                            <option value="Apotek">Apotek</option>
                            <option value="Laboratorium">Laboratorium</option>
                            <option value="Homecare">Homecare</option>
                            <option value="TPKU">TPKU</option>
                        </select>
                    </div>

                    {/* ================= TABLE ================= */}
                    <div className="bg-white p-6 rounded-lg shadow">
                        <h3 className="text-lg font-semibold mb-4">
                            Resume PKS Kesehatan Regional 3 Jawa Barat
                        </h3>

                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-100">
                                    <th className="p-2 border">Nama Mitra</th>
                                    <th className="p-2 border">Jenis</th>
                                    <th className="p-2 border">Akhir</th>
                                    <th className="p-2 border">Resume</th>
                                    <th className="p-2 border">PKS</th>
                                    <th className="p-2 border">AMD II</th>
                                    <th className="p-2 border">Lainnya</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredTable.length > 0 ? (
                                    filteredTable.map((row, i) => (
                                        <tr key={i}>
                                            <td className="p-2 border">{row.mitra}</td>
                                            <td className="p-2 border">{row.jenis_mitra}</td>
                                            <td className="p-2 border">{row.tanggal_akhir}</td>
                                            <td className="p-2 border">{row.resume ?? '-'}</td>

                                            <td className="p-2 border">
                                                {row.file_pks_induk
                                                    ? <a href={`/storage/${row.file_pks_induk}`} target="_blank" className="text-blue-600 underline">Lihat</a>
                                                    : '-'}
                                            </td>

                                            <td className="p-2 border">
                                                {row.file_amd2
                                                    ? <a href={`/storage/${row.file_amd2}`} target="_blank" className="text-blue-600 underline">Lihat</a>
                                                    : '-'}
                                            </td>

                                            <td className="p-2 border">
                                                {row.file_sideletter
                                                    ? <a href={`/storage/${row.file_sideletter}`} target="_blank" className="text-blue-600 underline">Lihat</a>
                                                    : '-'}
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="7" className="text-center py-4">
                                            Tidak ada data
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                </div>
            </div>
        </AuthenticatedLayout>
    );
}
