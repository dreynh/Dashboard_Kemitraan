import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function IndexMonitor({ monthlyData }) {
    const months = [
        'Januari', 'Februari', 'Maret', 'April',
        'Mei', 'Juni', 'Juli', 'Agustus',
        'September', 'Oktober', 'November', 'Desember'
    ];

    return (
        <AuthenticatedLayout header="Monitoring PKS">
            <Head title="Monitoring PKS" />

            {/* HEADER */}
            <div className="bg-red-700 text-white px-6 py-4 mb-6 flex justify-between items-center rounded-md">
                <h1 className="text-xl font-bold">
                    Monthly Monitoring Progres Penyelesaian PKS
                </h1>
                <div className="bg-white text-red-700 px-4 py-2 rounded font-semibold">
                    STATUS PKS
                </div>
            </div>

            {/* GRID BULAN */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                {months.map((month) => {
                    const data = monthlyData?.[month] || [];

                    return (
                        <div key={month} className="bg-white rounded shadow">
                            {/* BULAN */}
                            <div className="bg-red-700 text-white px-4 py-2 font-semibold">
                                {month.toUpperCase()}
                            </div>

                            {/* TABLE */}
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm">
                                    <thead className="bg-gray-100">
                                        <tr>
                                            <th className="p-2 border">MITRA</th>
                                            <th className="p-2 border">AKHIR</th>
                                            <th className="p-2 border">STATUS</th>
                                            <th className="p-2 border">PROG</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {data.length > 0 ? (
                                            data.map((item, i) => (
                                                <tr key={i}>
                                                    <td className="p-2 border">{item.nama}</td>
                                                    <td className="p-2 border text-center">
                                                        {item.tanggal_akhir}
                                                    </td>
                                                    <td className="p-2 border text-center">
                                                        <span
                                                            className={`px-2 py-1 rounded text-white text-xs
                                                                ${item.notif === 'AKTIF' ? 'bg-green-600' :
                                                                  item.notif === 'PROSES PERPANJANG' ? 'bg-yellow-500' :
                                                                  'bg-red-600'}`}
                                                        >
                                                            {item.notif}
                                                        </span>
                                                    </td>
                                                    <td className="p-2 border text-center">
                                                        {item.progres ?? '-'}
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="4" className="text-center py-4 text-gray-500">
                                                    No data
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    );
                })}
            </div>
        </AuthenticatedLayout>
    );
}
