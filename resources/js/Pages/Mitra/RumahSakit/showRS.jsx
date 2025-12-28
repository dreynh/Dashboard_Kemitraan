import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Link } from '@inertiajs/react';

export default function ShowRS({ rumahSakit }) {
    return (
        <AuthenticatedLayout header={`Detail Mitra: ${rumahSakit.mitra}`}>
            <div className="max-w-4xl mx-auto bg-white p-6 rounded-md shadow space-y-4">
                <div>
                    <strong>Mitra:</strong> {rumahSakit.mitra}
                </div>
                <div>
                    <strong>Kota:</strong> {rumahSakit.kota}
                </div>
                <div>
                    <strong>Provinsi:</strong> {rumahSakit.provinsi}
                </div>
                <div>
                    <strong>Alamat:</strong> {rumahSakit.alamat}
                </div>
                <div>
                    <strong>Tanggal Akhir PKS:</strong> {rumahSakit.tanggal_akhir}
                </div>
                <div>
                    <strong>Sisa PKS:</strong> {rumahSakit.sisa_pks}
                </div>
                <div>
                    <strong>Notif:</strong> {rumahSakit.notif}
                </div>
                <div>
                    <strong>Progres:</strong> {rumahSakit.progres}
                </div>
                <div>
                    <strong>Keterangan Progres:</strong> {rumahSakit.ket_progres}
                </div>
                <div>
                    <strong>Resume Kesepakatan:</strong> {rumahSakit.resume}
                </div>

                <div>
                    <strong>File PKS Induk:</strong>{' '}
                    {rumahSakit.file_pks_induk ? (
                        <a
                            href={rumahSakit.file_pks_induk}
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
                    {rumahSakit.file_amd1 ? (
                        <a
                            href={rumahSakit.file_amd1}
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
                    {rumahSakit.file_amd2 ? (
                        <a
                            href={rumahSakit.file_amd2}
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
                    {rumahSakit.file_sideletter ? (
                        <a
                            href={rumahSakit.file_sideletter}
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
                    <Link href={route('rumah-sakit.index')} className="text-red-600 hover:underline">
                        Kembali
                    </Link>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
