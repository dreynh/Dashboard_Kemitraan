import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Link } from '@inertiajs/react';

export default function ShowKU({ klinik_utama }) {
    if (!klinik_utama) {
        return <div>Data tidak ditemukan</div>;
    }

    return (
        <AuthenticatedLayout header={`Detail Mitra: ${klinik_utama.mitra}`}>
            <div className="max-w-4xl mx-auto bg-white p-6 rounded-md shadow space-y-4">
                <div>
                    <strong>Mitra:</strong> {klinik_utama.mitra}
                </div>
                <div>
                    <strong>Kota:</strong> {klinik_utama.kota}
                </div>
                <div>
                    <strong>Provinsi:</strong> {klinik_utama.provinsi}
                </div>
                <div>
                    <strong>Alamat:</strong> {klinik_utama.alamat}
                </div>
                <div>
                    <strong>Tanggal Akhir PKS:</strong> {klinik_utama.tanggal_akhir}
                </div>
                <div>
                    <strong>Sisa PKS:</strong> {klinik_utama.sisa_pks}
                </div>
                <div>
                    <strong>Notif:</strong> {klinik_utama.notif}
                </div>
                <div>
                    <strong>Progres:</strong> {klinik_utama.progres}
                </div>
                <div>
                    <strong>Keterangan Progres:</strong> {klinik_utama.ket_progres}
                </div>
                <div>
                    <strong>Resume Kesepakatan:</strong> {klinik_utama.resume}
                </div>

                <div>
                    <strong>File PKS Induk:</strong>{' '}
                    {klinik_utama.file_pks_induk ? (
                        <a
                            href={klinik_utama.file_pks_induk}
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
                    {klinik_utama.file_amd1 ? (
                        <a
                            href={klinik_utama.file_amd1}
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
                    {klinik_utama.file_amd2 ? (
                        <a
                            href={klinik_utama.file_amd2}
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
                    {klinik_utama.file_sideletter ? (
                        <a
                            href={klinik_utama.file_sideletter}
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
                    <Link href={route('klinik-utama.index')} className="text-red-600 hover:underline">
                        Kembali
                    </Link>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
