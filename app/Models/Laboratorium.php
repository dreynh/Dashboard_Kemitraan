<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Laboratorium extends Model
{
     use HasFactory;

     protected $table = 'laboratoriums';
    protected $fillable = [
        'no',
        'mitra',
        'kota',
        'provinsi',
        'alamat',
        'tanggal_awal',
        'tanggal_akhir',
        'sisa_pks',
        'notif',
        'progres',
        'ket_progres',
        'file_pks_induk',
        'file_amd1',
        'file_amd2',
        'file_sideletter',
        'resume',
    ];
}
