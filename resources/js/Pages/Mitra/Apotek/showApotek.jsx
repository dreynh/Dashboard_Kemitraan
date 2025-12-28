import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Link } from '@inertiajs/react';

export default function ShowApotek({ apotek }) {
    if (!apotek) {
        return <div>Data tidak ditemukan</div>;
    }

    return (
        <AuthenticatedLayout header={`Detail Apotek: ${apotek.nama}`}>
            <div className="max-w-4xl mx-auto bg-white p-6 rounded-md shadow space-y-4">
                <div>
                    <strong>Nama Apotek:</strong> {apotek.nama}
                </div>
                <div>
                    <strong>Kota:</strong> {apotek.kota}
                </div>
                <div>
                    <strong>Provinsi:</strong> {apotek.provinsi}
                </div>
                <div>
                    <strong>Alamat:</strong> {apotek.alamat}
                </div>
                <div>
                    <strong>Tanggal Akhir PKS:</strong> {apotek.tanggal_akhir}
                </div>
                <div>
                    <strong>Sisa PKS:</strong> {apotek.sisa_pks}
                </div>
                <div>
                    <strong>Notif:</strong> {apotek.notif}
                </div>
                <div>
                    <strong>Progres:</strong> {apotek.progres}
                </div>
                <div>
                    <strong>Keterangan Progres:</strong> {apotek.ket_progres}
                </div>
                <div>
                    <strong>Resume Kesepakatan:</strong> {apotek.resume}
                </div>

                <div>
                    <strong>File PKS Induk:</strong>{' '}
                    {apotek.file_pks_induk ? (
                        <a
                            href={apotek.file_pks_induk}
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
                    {apotek.file_amd1 ? (
                        <a
                            href={apotek.file_amd1}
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
                    {apotek.file_amd2 ? (
                        <a
                            href={apotek.file_amd2}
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
                    {apotek.file_sideletter ? (
                        <a
                            href={apotek.file_sideletter}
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
                    <Link href={route('apotek.index')} className="text-red-600 hover:underline">
                        Kembali
                    </Link>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
