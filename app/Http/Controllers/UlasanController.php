<?php

namespace App\Http\Controllers;

use App\Models\Ulasan;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Destinasi;

class UlasanController extends Controller
{
    public function index()
    {
        $ulasans = Ulasan::with(['user', 'destinasi'])
            ->latest()
            ->get()
            ->map(function ($u) {
                return [
                    'id' => $u->id,
                    'komentar' => $u->komentar,
                    'rating' => $u->rating,
                    'tanggal' => $u->created_at->format('Y-m-d H:i'),
                    'user_id' => $u->user_id,
                    'name' => $u->user->name,
                    'avatar' => $u->user->avatar ?? null,
                    'destinasi_id' => $u->destinasi_id,
                ];
            });

        return Inertia::render('destinasi/detail', [
            'ulasans' => $ulasans,
        ]);
    }

    public function dashboard()
    {
        $ulasans = Ulasan::with(['user', 'destinasi'])
            ->latest()
            ->get()
            ->map(function ($u) {
                return [
                    'id' => $u->id,
                    'komentar' => $u->komentar,
                    'rating' => $u->rating,
                    'created_at' => $u->created_at->format('Y-m-d H:i'),
                    'user' => [
                        'id' => $u->user->id ?? null,
                        'name' => $u->user->name ?? 'Tidak Diketahui',
                        'avatar' => $u->user->avatar ?? null,
                    ],
                    'destinasi' => [
                        'id' => $u->destinasi->id ?? null,
                        'nama' => $u->destinasi->nama ?? '-',
                    ],
                ];
            });

        $destinasi = Destinasi::all();

        return Inertia::render('admin/ulasanpage', [
            'stats' => [
                'total_destinasi' => $destinasi->count(),
                'total_ulasan' => $destinasi->sum(fn($d) => $d->ulasan->count()),
                'average_rating' => round($destinasi->avg(fn($d) => $d->ulasan->avg('rating')), 2),
                'total_users' => \App\Models\User::count(),
            ],
            'ulasan' => $ulasans,
        ]);
    }


    public function store(Request $request)
    {
        $request->validate([
            'destinasi_id' => 'required|exists:destinasi,id',
            'user_id' => 'required|exists:users,id',
            'komentar' => 'required|string',
            'rating' => 'required|integer|min:1|max:5',
            'gambar' => 'nullable|image|mimes:jpg,jpeg,png|max:2048',
        ]);

        $path = null;
        if ($request->hasFile('gambar')) {
            $path = $request->file('gambar')->store('ulasan', 'public');
        }

        $ulasan = Ulasan::create([
            'destinasi_id' => $request->destinasi_id,
            'user_id' => $request->user_id,
            'komentar' => $request->komentar,
            'rating' => $request->rating,
            'gambar' => $path,
        ]);

        return response()
            ->json([
                'message' => 'Ulasan berhasil ditambahkan',
                'data' => $ulasan
            ], 201);
    }

    public function update(Request $request, Ulasan $ulasan)
    {
        if ($ulasan->user_id !== auth()->id()) {
            abort(403, 'Tidak boleh edit ulasan orang lain');
        }

        $request->validate([
            'komentar' => 'required|string',
            'rating' => 'required|integer|min:1|max:5',
            'gambar' => 'nullable|image|mimes:jpg,jpeg,png|max:2048',
        ]);

        $data = $request->only(['komentar', 'rating']);

        if ($request->hasFile('gambar')) {
            $data['gambar'] = $request->file('gambar')->store('ulasan', 'public');
        }

        $ulasan->update($data);

        return back()->with('success', 'Ulasan berhasil diupdate');
    }

    public function destroy(Ulasan $ulasan)
    {
        if (
            $ulasan->user_id !== auth()->id() &&
            auth()->user()->role !== 'admin'
        ) {
            abort(403);
        }

        $ulasan->delete();

        return back()->with('success', 'Ulasan berhasil dihapus');
    }
}
