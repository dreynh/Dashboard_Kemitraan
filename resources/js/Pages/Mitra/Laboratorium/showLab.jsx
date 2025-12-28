import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Link } from '@inertiajs/react';

export default function ShowLab({ laboratorium }) {
    if (!laboratorium) {
        return <div>Data tidak ditemukan</div>;
    }

    return (
        <AuthenticatedLayout header={`Detail Mitra: ${laboratorium.mitra}`}>
            <div className="max-w-4xl mx-auto bg-white p-6 rounded-md shadow space-y-4">
                <div>
                    <strong>Mitra:</strong> {laboratorium.mitra}
                </div>
                <div>
                    <strong>Kota:</strong> {laboratorium.kota}
                </div>
                <div>
                    <strong>Provinsi:</strong> {laboratorium.provinsi}
                </div>
                <div>
                    <strong>Alamat:</strong> {laboratorium.alamat}
                </div>
                <div>
                    <strong>Tanggal Awal PKS:</strong> {laboratorium.tanggal_awal}
                </div>
                <div>
                    <strong>Tanggal Akhir PKS:</strong> {laboratorium.tanggal_akhir}
                </div>
                <div>
                    <strong>Sisa PKS:</strong> {laboratorium.sisa_pks}
                </div>
                <div>
                    <strong>Notif:</strong> {laboratorium.notif}
                </div>
                <div>
                    <strong>Progres:</strong> {laboratorium.progres}
                </div>
                <div>
                    <strong>Keterangan Progres:</strong> {laboratorium.ket_progres}
                </div>
                <div>
                    <strong>Resume Kesepakatan:</strong> {laboratorium.resume}
                </div>

                <div>
                    <strong>File PKS Induk:</strong>{' '}
                    {laboratorium.file_pks_induk ? (
                        <a
                            href={laboratorium.file_pks_induk}
                            target="_blank"
                            className="text-blue-600 underline"
                        >
                            Lihat Dokumen
                        </a>
                    ) : (
                        'Tidak ada'
                    )}
                </div>
                <div>
                    <strong>File AMD I:</strong>{' '}
                    {laboratorium.file_amd1 ? (
                        <a
                            href={laboratorium.file_amd1}
                            target="_blank"
                            className="text-blue-600 underline"
                        >
                            Lihat Dokumen
                        </a>
                    ) : (
                        'Tidak ada'
                    )}
                </div>
                <div>
                    <strong>File AMD II:</strong>{' '}
                    {laboratorium.file_amd2 ? (
                        <a
                            href={laboratorium.file_amd2}
                            target="_blank"
                            className="text-blue-600 underline"
                        >
                            Lihat Dokumen
                        </a>
                    ) : (
                        'Tidak ada'
                    )}
                </div>
                <div>
                    <strong>File Sideletter:</strong>{' '}
                    {laboratorium.file_sideletter ? (
                        <a
                            href={laboratorium.file_sideletter}
                            target="_blank"
                            className="text-blue-600 underline"
                        >
                            Lihat Dokumen
                        </a>
                    ) : (
                        'Tidak ada'
                    )}
                </div>

                <div className="flex justify-end mt-4">
                    <Link href={route('laboratorium.index')} className="text-red-600 hover:underline">
                        Kembali
                    </Link>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
