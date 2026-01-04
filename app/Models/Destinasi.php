<?php

namespace App\Models;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use App\Models\Ulasan;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Destinasi extends Model
{
    use HasFactory;

    protected $table = 'destinasi';

    protected $fillable = [
        'nama',
        'kategori',
        'lokasi',
        'latitude',
        'longitude',
        'gambar',
        'kontak',
        'harga',
        'jamOprasional',
        'deskripsi',
    ];

    public function ulasan(): HasMany
    {
        return $this->hasMany(Ulasan::class, 'destinasi_id', 'id');
    }

}
