import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Link, useForm } from '@inertiajs/react';
import { useState } from 'react';

export default function EditRS({ rumahSakit }) {
    const [tanggalAkhir, setTanggalAkhir] = useState(rumahSakit.tanggal_akhir || '');
    const [sisaPKS, setSisaPKS] = useState(rumahSakit.sisa_pks || '');
    const [notif, setNotif] = useState(rumahSakit.notif || '');

    const { data, setData, put, processing, errors } = useForm({
        no: rumahSakit.no || '',
        mitra: rumahSakit.mitra || '',
        kota: rumahSakit.kota || '',
        provinsi: rumahSakit.provinsi || '',
        alamat: rumahSakit.alamat || '',
        tanggal_awal: rumahSakit.tanggal_awal || '',
        tanggal_akhir: rumahSakit.tanggal_akhir || '',
        sisa_pks: rumahSakit.sisa_pks || '',
        notif: rumahSakit.notif || '',
        progres: rumahSakit.progres || '',
        ket_progres: rumahSakit.ket_progres || '',
        file_pks_induk: rumahSakit.file_pks_induk || '',
        file_amd1: rumahSakit.file_amd1 || '',
        file_amd2: rumahSakit.file_amd2 || '',
        file_sideletter: rumahSakit.file_sideletter || '',
        resume: rumahSakit.resume || '',
    });

    const handleTanggalAkhirChange = (e) => {
        const akhir = e.target.value;
        setData('tanggal_akhir', akhir);
        setTanggalAkhir(akhir);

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
        put(route('rumah-sakit.update', rumahSakit.id));
    };

    return (
        <AuthenticatedLayout header={`Edit Rumah Sakit: ${rumahSakit.mitra}`}>
            <div className="max-w-4xl mx-auto bg-white p-6 rounded-md shadow space-y-4">
                <form onSubmit={submit}>
                    {/* Nomor */}
                    <div>
                        <label className="block mb-1 font-semibold">No</label>
                        <input
                            type="number"
                            value={data.no}
                            onChange={(e) => setData('no', e.target.value)}
                            className="w-full border rounded-md px-3 py-2"
                        />
                        {errors.no && <div className="text-red-600">{errors.no}</div>}
                    </div>

                    {/* Mitra */}
                    <div>
                        <label className="block mb-1 font-semibold">Mitra</label>
                        <input
                            type="text"
                            value={data.mitra}
                            onChange={(e) => setData('mitra', e.target.value)}
                            className="w-full border rounded-md px-3 py-2"
                            required
                        />
                        {errors.mitra && <div className="text-red-600">{errors.mitra}</div>}
                    </div>

                    {/* Kota */}
                    <div>
                        <label className="block mb-1 font-semibold">Kota</label>
                        <input
                            type="text"
                            value={data.kota}
                            onChange={(e) => setData("kota", e.target.value)}
                            className="w-full border rounded-md px-3 py-2"
                        />
                        {errors.kota && <div className="text-red-600">{errors.kota}</div>}
                    </div>

                    {/* Provinsi */}
                    <div>
                        <label className="block mb-1 font-semibold">Provinsi</label>
                        <input
                            type="text"
                            value={data.provinsi}
                            onChange={(e) => setData("provinsi", e.target.value)}
                            className="w-full border rounded-md px-3 py-2"
                        />
                        {errors.provinsi && <div className="text-red-600">{errors.provinsi}</div>}
                    </div>

                    {/* Alamat */}
                    <div>
                        <label className="block mb-1 font-semibold">Alamat</label>
                        <textarea
                            value={data.alamat}
                            onChange={(e) => setData("alamat", e.target.value)}
                            className="w-full border rounded-md px-3 py-2"
                        />
                        {errors.alamat && <div className="text-red-600">{errors.alamat}</div>}
                    </div>

                    {/* Tanggal Awal */}
                    <div>
                        <label className="block mb-1 font-semibold">Tanggal Awal</label>
                        <input
                            type="date"
                            value={data.tanggal_awal}
                            onChange={(e) => setData("tanggal_awal", e.target.value)}
                            className="w-full border rounded-md px-3 py-2"
                        />
                        {errors.tanggal_awal && <div className="text-red-600">{errors.tanggal_awal}</div>}
                    </div>

                    {/* Tanggal Akhir */}
                    <div>
                        <label className="block mb-1 font-semibold">Tanggal Akhir</label>
                        <input
                            type="date"
                            value={tanggalAkhir}
                            onChange={handleTanggalAkhirChange}
                            className="w-full border rounded-md px-3 py-2"
                        />
                        {errors.tanggal_akhir && <div className="text-red-600">{errors.tanggal_akhir}</div>}
                    </div>

                    {/* Sisa PKS */}
                    <div>
                        <label className="block mb-1 font-semibold">Sisa PKS</label>
                        <input
                            type="text"
                            value={sisaPKS}
                            readOnly
                            className="w-full border rounded-md px-3 py-2 bg-gray-100"
                        />
                    </div>

                    {/* Notifikasi */}
                    <div>
                        <label className="block mb-1 font-semibold">Notifikasi</label>
                        <input
                            type="text"
                            value={notif}
                            readOnly
                            className="w-full border rounded-md px-3 py-2 bg-gray-100"
                        />
                    </div>

                    {/* Progress */}
                    <div>
                        <label className="block mb-1 font-semibold">Progress</label>
                        <select
                            value={data.progres}
                            onChange={(e) => setData("progres", e.target.value)}
                            className="w-full border rounded-md px-3 py-2"
                        >
                            <option value="" disabled>Pilih Progres</option>
                            <option value="drafting">Drafting</option>
                            <option value="in_checking_hss_hso">In Checking HSS/HSO</option>
                            <option value="in_checking_mitra">In Checking Mitra</option>
                            <option value="signing_gm_mitra">Signing GM/Mitra</option>
                            <option value="done">Done</option>
                        </select>
                        {errors.progres && <div className="text-red-600">{errors.progres}</div>}
                    </div>

                    {/* Keterangan Progress */}
                    <div>
                        <label className="block mb-1 font-semibold">Keterangan Progres</label>
                        <textarea
                            value={data.ket_progres}
                            onChange={(e) => setData("ket_progres", e.target.value)}
                            className="w-full border rounded-md px-3 py-2"
                        />
                        {errors.ket_progres && <div className="text-red-600">{errors.ket_progres}</div>}
                    </div>

                    {/* Dokumen Link */}
                    <div>
                        <label className="block mb-1 font-semibold">File PKS Induk (Link)</label>
                        <input
                            type="text"
                            value={data.file_pks_induk}
                            onChange={(e) => setData("file_pks_induk", e.target.value)}
                            className="w-full border rounded-md px-3 py-2"
                            placeholder="Masukkan link Google Drive / URL"
                        />
                        {errors.file_pks_induk && <div className="text-red-600">{errors.file_pks_induk}</div>}
                    </div>

                    <div>
                        <label className="block mb-1 font-semibold">File AMD 1 (Link)</label>
                        <input
                            type="text"
                            value={data.file_amd1}
                            onChange={(e) => setData("file_amd1", e.target.value)}
                            className="w-full border rounded-md px-3 py-2"
                            placeholder="Masukkan link Google Drive / URL"
                        />
                        {errors.file_amd1 && <div className="text-red-600">{errors.file_amd1}</div>}
                    </div>

                    <div>
                        <label className="block mb-1 font-semibold">File AMD 2 (Link)</label>
                        <input
                            type="text"
                            value={data.file_amd2}
                            onChange={(e) => setData("file_amd2", e.target.value)}
                            className="w-full border rounded-md px-3 py-2"
                            placeholder="Masukkan link Google Drive / URL"
                        />
                        {errors.file_amd2 && <div className="text-red-600">{errors.file_amd2}</div>}
                    </div>

                    <div>
                        <label className="block mb-1 font-semibold">File Sideletter (Link)</label>
                        <input
                            type="text"
                            value={data.file_sideletter}
                            onChange={(e) => setData("file_sideletter", e.target.value)}
                            className="w-full border rounded-md px-3 py-2"
                            placeholder="Masukkan link Google Drive / URL"
                        />
                        {errors.file_sideletter && <div className="text-red-600">{errors.file_sideletter}</div>}
                    </div>

                    {/* Resume */}
                    <div>
                        <label className="block mb-1 font-semibold">Resume</label>
                        <textarea
                            value={data.resume}
                            onChange={(e) => setData("resume", e.target.value)}
                            className="w-full border rounded-md px-3 py-2"
                            placeholder="Masukkan resume"
                        />
                        {errors.resume && <div className="text-red-600">{errors.resume}</div>}
                    </div>

                    {/* Tombol */}
                    <div className="flex justify-between items-center mt-4">
                        <Link
                            href={route('rumah-sakit.index')}
                            className="text-red-600 hover:underline"
                        >
                            Kembali
                        </Link>
                        <button
                            type="submit"
                            disabled={processing}
                            className="bg-yellow-600 text-white px-4 py-2 rounded-md hover:bg-yellow-700"
                        >
                            {processing ? 'Mengupdate...' : 'Update'}
                        </button>
                    </div>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
