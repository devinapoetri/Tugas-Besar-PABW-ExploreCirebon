<?php

namespace App\Http\Controllers\Admin;
use App\Http\Controllers\Controller;
use App\Models\Destinasi;
use Inertia\Inertia;
use Illuminate\Http\Request;

class DestinasiController extends Controller
{
    public function index(Request $request)
    {
        $destinasi = Destinasi::with('ulasan')
            ->get()
            ->map(function ($d) {
                return [
                    'id' => $d->id,
                    'nama' => $d->nama,
                    'lokasi' => $d->lokasi,
                    'telepon' => $d->kontak,
                    'gambar' => $d->gambar,
                    'kategori' => $d->kategori,
                    'rata_rating' => round($d->ulasan->avg('rating') ?? 0, 1),
                ];
            });
        
    if ($request->wantsJson()) {
            return response()->json([
                'data' => $destinasi
            ]);
        }
        return Inertia::render('destinasi', [
            'destinasi' => $destinasi
            
        ]);
    }


    public function show($id, Request $request)
    {
        $destinasi = Destinasi::with(['ulasan.user'])
            ->withAvg('ulasan', 'rating')
            ->withCount('ulasan')
            ->findOrFail($id);

        if ($request->wantsJson()) {
            return response()->json([
                'data' => $destinasi
            ]);
        }

        return Inertia::render('detail_destinasi', [
            'destinasi' => [
                ...$destinasi->toArray(),
                'rata_rating' => round($destinasi->ulasan_avg_rating ?? 0, 1),
                'totalUlasan' => $destinasi->ulasan_count,
            ],
            'ulasan' => $destinasi->ulasan->map(fn($u) => [
                'id' => $u->id,
                'komentar' => $u->komentar,
                'rating' => $u->rating,
                'created_at' => $u->created_at->format('Y-m-d H:i'),
                'user_id' => $u->user_id,
                'name' => $u->user->name ?? 'Tidak Diketahui',
                'avatar' => $u->user->avatar ?? null,
                'destinasi_id' => $u->destinasi_id,
            ]),
        ]);
    }


    public function dashboard()
    {
        $destinasi = Destinasi::all();
        return Inertia::render('admin/destinasipage', [
            'stats' => [
                'total_destinasi' => $destinasi->count(),
                'total_ulasan' => $destinasi->sum(fn($d) => $d->ulasan->count()),
                'average_rating' => round($destinasi->avg(fn($d) => $d->ulasan->avg('rating')), 2),
                'total_users' => \App\Models\User::count(),
            ],
            'destinasi' => $destinasi
        ]);
    }


    public function store(Request $request)
    {
        $request->validate([
            'nama' => 'required|string|max:255',
            'kategori' => 'required|in:Budaya,Religi,Kuliner',
            'lokasi' => 'required|string|max:255',
            'latitude' => 'nullable|string|max:255',
            'longitude' => 'nullable|string|max:255',
            'gambar' => 'nullable|image|max:2048',
            'kontak' => 'nullable|string|max:255',
            'harga' => 'nullable|string|max:255',
            'jamOprasional' => 'nullable|string|max:255',
            'deskripsi' => 'required|string',
        ]);

        $data = $request->all();
        if ($request->hasFile('gambar')) {
            $data['gambar'] = $request->file('gambar')->store('destinasi', 'public');
        }

        Destinasi::create($data);

        return redirect()->back()->with('success', 'Destinasi berhasil ditambahkan');
    }

    public function update(Request $request, $id)
    {
        $destinasi = Destinasi::findOrFail($id);

        $destinasi->update($request->all());

        return redirect()->back()->with('success', 'Destinasi berhasil diperbarui');
    }


    public function destroy(Destinasi $destinasi)
    {
        $destinasi->delete();
        return redirect()->route('destinasipage')
            ->with('success', 'Destinasi berhasil dihapus');
    }

}
