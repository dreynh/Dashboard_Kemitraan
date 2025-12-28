import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Link } from '@inertiajs/react';

export default function ShowHomecare({ homecare }) {
    if (!homecare) {
        return <div>Data tidak ditemukan</div>;
    }

    return (
        <AuthenticatedLayout header={`Detail Homecare: ${homecare.mitra}`}>
            <div className="max-w-4xl mx-auto bg-white p-6 rounded-md shadow space-y-4">

                <div>
                    <strong>No:</strong> {homecare.no}
                </div>

                <div>
                    <strong>Mitra:</strong> {homecare.mitra}
                </div>

                <div>
                    <strong>Kota:</strong> {homecare.kota}
                </div>

                <div>
                    <strong>Provinsi:</strong> {homecare.provinsi}
                </div>

                <div>
                    <strong>Alamat:</strong> {homecare.alamat}
                </div>

                <div>
                    <strong>Tanggal Awal:</strong> {homecare.tanggal_awal}
                </div>

                <div>
                    <strong>Tanggal Akhir:</strong> {homecare.tanggal_akhir}
                </div>

                <div>
                    <strong>Sisa PKS:</strong> {homecare.sisa_pks}
                </div>

                <div>
                    <strong>Notif:</strong> {homecare.notif}
                </div>

                <div>
                    <strong>Progres:</strong> {homecare.progres}
                </div>

                <div>
                    <strong>Keterangan Progres:</strong> {homecare.ket_progres}
                </div>

                <div>
                    <strong>Resume Kesepakatan:</strong> {homecare.resume}
                </div>

                {/* Dokumen */}
                <div>
                    <strong>File PKS Induk:</strong>{' '}
                    {homecare.file_pks_induk ? (
                        <a
                            href={homecare.file_pks_induk}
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
                    {homecare.file_amd1 ? (
                        <a
                            href={homecare.file_amd1}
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
                    {homecare.file_amd2 ? (
                        <a
                            href={homecare.file_amd2}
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
                    {homecare.file_sideletter ? (
                        <a
                            href={homecare.file_sideletter}
                            target="_blank"
                            className="text-blue-600 underline"
                        >
                            Lihat Dokumen
                        </a>
                    ) : (
                        'Tidak ada'
                    )}
                </div>

                {/* Tombol */}
                <div className="flex justify-end mt-6">
                    <Link
                        href={route('homecare.index')}
                        className="text-red-600 hover:underline"
                    >
                        Kembali
                    </Link>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
