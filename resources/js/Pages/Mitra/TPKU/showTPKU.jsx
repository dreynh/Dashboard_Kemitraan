import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Link } from '@inertiajs/react';

export default function ShowTPKU({ tpku }) {
    return (
        <AuthenticatedLayout header={`Detail TPKU: ${tpku.mitra}`}>
            <div className="max-w-4xl mx-auto bg-white p-6 rounded-md shadow space-y-4">
                <div>
                    <strong>Mitra:</strong> {tpku.mitra}
                </div>
                <div>
                    <strong>Kota:</strong> {tpku.kota}
                </div>
                <div>
                    <strong>Provinsi:</strong> {tpku.provinsi}
                </div>
                <div>
                    <strong>Alamat:</strong> {tpku.alamat}
                </div>
                <div>
                    <strong>Tanggal Akhir PKS:</strong> {tpku.tanggal_akhir}
                </div>
                <div>
                    <strong>Sisa PKS:</strong> {tpku.sisa_pks}
                </div>
                <div>
                    <strong>Notif:</strong> {tpku.notif}
                </div>
                <div>
                    <strong>Progres:</strong> {tpku.progres}
                </div>
                <div>
                    <strong>Keterangan Progres:</strong> {tpku.ket_progres}
                </div>
                <div>
                    <strong>Resume Kesepakatan:</strong> {tpku.resume}
                </div>

                <div>
                    <strong>File PKS Induk:</strong>{' '}
                    {tpku.file_pks_induk ? (
                        <a
                            href={tpku.file_pks_induk}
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
                    {tpku.file_amd1 ? (
                        <a
                            href={tpku.file_amd1}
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
                    {tpku.file_amd2 ? (
                        <a
                            href={tpku.file_amd2}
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
                    {tpku.file_sideletter ? (
                        <a
                            href={tpku.file_sideletter}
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
                    <Link href={route('tpku.index')} className="text-red-600 hover:underline">
                        Kembali
                    </Link>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
