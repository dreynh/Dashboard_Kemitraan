import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Link, useForm } from '@inertiajs/react';
import { useState, useEffect } from 'react';

export default function EditKU({ klinik_utama }) {
    const { data, setData, put, processing, errors } = useForm({
        no: klinik_utama.no || '',
        mitra: klinik_utama.mitra || '',
        kota: klinik_utama.kota || '',
        provinsi: klinik_utama.provinsi || '',
        alamat: klinik_utama.alamat || '',
        tanggal_awal: klinik_utama.tanggal_awal || '',
        tanggal_akhir: klinik_utama.tanggal_akhir || '',
        sisa_pks: klinik_utama.sisa_pks || '',
        notif: klinik_utama.notif || '',
        progres: klinik_utama.progres || '',
        ket_progres: klinik_utama.ket_progres || '',
        file_pks_induk: klinik_utama.file_pks_induk || '',
        file_amd1: klinik_utama.file_amd1 || '',
        file_amd2: klinik_utama.file_amd2 || '',
        file_sideletter: klinik_utama.file_sideletter || '',
        resume: klinik_utama.resume || '',
    });

    const [sisaPKS, setSisaPKS] = useState(data.sisa_pks);
    const [notif, setNotif] = useState(data.notif);

    // hitung ulang kalau tanggal akhir berubah
    const handleTanggalAkhirChange = (e) => {
        const akhir = e.target.value;
        setData('tanggal_akhir', akhir);

        if (!akhir) {
            setSisaPKS('');
            setNotif('');
            setData('sisa_pks', '');
            setData('notif', '');
            return;
        }

        const today = new Date();
        const endDate = new Date(akhir);
        const diffTime = endDate - today;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        setSisaPKS(diffDays);
        setData('sisa_pks', diffDays);

        if (diffDays >= 30) {
            setNotif('AKTIF');
            setData('notif', 'AKTIF');
        } else if (diffDays <= 0) {
            setNotif('EXPIRED');
            setData('notif', 'EXPIRED');
        } else {
            setNotif('PROSES PERPANJANG');
            setData('notif', 'PROSES PERPANJANG');
        }
    };

    const submit = (e) => {
        e.preventDefault();
        put(route('klinik-utama.update', klinik_utama.id));
    };

    return (
        <AuthenticatedLayout header={`Edit Klinik Utama: ${klinik_utama.mitra}`}>
            <div className="max-w-4xl mx-auto bg-white p-6 rounded-md shadow space-y-4">
                <form onSubmit={submit} encType="multipart/form-data">
                    {/* Nomor urut */}
                    <div>
                        <label className="block mb-1 font-semibold">No</label>
                        <input type="number" value={data.no} onChange={(e) => setData('no', e.target.value)} className="w-full border rounded-md px-3 py-2" />
                        {errors.no && <div className="text-red-600">{errors.no}</div>}
                    </div>

                    {/* Mitra */}
                    <div>
                        <label className="block mb-1 font-semibold">Mitra</label>
                        <input type="text" value={data.mitra} onChange={(e) => setData('mitra', e.target.value)} className="w-full border rounded-md px-3 py-2" required />
                        {errors.mitra && <div className="text-red-600">{errors.mitra}</div>}
                    </div>

                    {/* Kota & Provinsi */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block mb-1 font-semibold">Kota</label>
                            <input type="text" value={data.kota} onChange={(e) => setData('kota', e.target.value)} className="w-full border rounded-md px-3 py-2" />
                        </div>
                        <div>
                            <label className="block mb-1 font-semibold">Provinsi</label>
                            <input type="text" value={data.provinsi} onChange={(e) => setData('provinsi', e.target.value)} className="w-full border rounded-md px-3 py-2" />
                        </div>
                    </div>

                    {/* Alamat */}
                    <div>
                        <label className="block mb-1 font-semibold">Alamat</label>
                        <textarea value={data.alamat} onChange={(e) => setData('alamat', e.target.value)} className="w-full border rounded-md px-3 py-2"></textarea>
                    </div>

                    {/* Tanggal */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block mb-1 font-semibold">Tanggal Awal</label>
                            <input type="date" value={data.tanggal_awal} onChange={(e) => setData('tanggal_awal', e.target.value)} className="w-full border rounded-md px-3 py-2" />
                        </div>
                        <div>
                            <label className="block mb-1 font-semibold">Tanggal Akhir</label>
                            <input type="date" value={data.tanggal_akhir} onChange={handleTanggalAkhirChange} className="w-full border rounded-md px-3 py-2" />
                        </div>
                    </div>

                    {/* Sisa PKS & Notif */}
                    <div>
                        <label className="block mb-1 font-semibold">Sisa PKS</label>
                        <input type="text" value={sisaPKS} readOnly className="w-full border rounded-md px-3 py-2 bg-gray-100" />
                    </div>
                    <div>
                        <label className="block mb-1 font-semibold">Notif</label>
                        <input type="text" value={notif} readOnly className="w-full border rounded-md px-3 py-2 bg-gray-100" />
                    </div>

                    {/* Progres */}
                    <div>
                        <label className="block mb-1 font-semibold">Progres</label>
                        <select value={data.progres} onChange={(e) => setData('progres', e.target.value)} className="w-full border rounded-md px-3 py-2">
                            <option value="" disabled>Pilih Progres</option>
                            <option value="drafting">Drafting</option>
                            <option value="in_checking_hss_hso">In Checking HSS/HSO</option>
                            <option value="in_checking_mitra">In Checking Mitra</option>
                            <option value="signing_gm_mitra">Signing GM/Mitra</option>
                            <option value="done">Done</option>
                        </select>
                    </div>

                    {/* Ket Progres */}
                    <div>
                        <label className="block mb-1 font-semibold">Ket Progres</label>
                        <textarea value={data.ket_progres} onChange={(e) => setData('ket_progres', e.target.value)} className="w-full border rounded-md px-3 py-2"></textarea>
                    </div>

                    {/* File Upload */}
                    <div>
                        <label className="block mb-1 font-semibold">File PKS INDUK</label>
                        <input type="text" value={data.file_pks_induk} onChange={(e) => setData('file_pks_induk', e.target.value)} className="w-full border rounded-md px-3 py-2" placeholder="Masukkan link PKS Induk" />
                    </div>

                    <div>
                        <label className="block mb-1 font-semibold">File AMD 1</label>
                        <input type="text" value={data.file_amd1} onChange={(e) => setData('file_amd1', e.target.value)} className="w-full border rounded-md px-3 py-2" placeholder="Masukkan link AMD 1" />
                    </div>

                    <div>
                        <label className="block mb-1 font-semibold">File AMD 2</label>
                        <input type="text" value={data.file_amd2} onChange={(e) => setData('file_amd2', e.target.value)} className="w-full border rounded-md px-3 py-2" placeholder="Masukkan link AMD 2" />
                    </div>

                    <div>
                        <label className="block mb-1 font-semibold">File Sideletter</label>
                        <input type="text" value={data.file_sideletter} onChange={(e) => setData('file_sideletter', e.target.value)} className="w-full border rounded-md px-3 py-2" placeholder="Masukkan link Sideletter" />
                    </div>

                    {/* Resume */}
                    <div>
                        <label className="block mb-1 font-semibold">Resume Kesepakatan</label>
                        <textarea value={data.resume} onChange={(e) => setData('resume', e.target.value)} className="w-full border rounded-md px-3 py-2"></textarea>
                    </div>

                    {/* Tombol */}
                    <div className="flex justify-between items-center mt-4">
                        <Link href={route('klinik-utama.index')} className="text-red-600 hover:underline">Kembali</Link>
                        <button type="submit" disabled={processing} className="bg-yellow-500 text-white px-4 py-2 rounded-md hover:bg-yellow-600">
                            {processing ? 'Menyimpan...' : 'Update'}
                        </button>
                    </div>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
