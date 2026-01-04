<?php

namespace App\Http\Controllers;
use App\Models\Destinasi;
use App\Models\User;
use Inertia\Inertia;

use Illuminate\Http\Request;

class UserController extends Controller
{
    public function dashboard()
    {
        $users = User::withCount('ulasan')
            ->get()
            ->map(fn($u) => [
                'id' => $u->id,
                'name' => $u->name,
                'email' => $u->email,
                'joined_at' => $u->created_at->format('Y-m-d H:i'),
                'total_ulasan' => $u->ulasan_count,
            ]);

        $destinasi = Destinasi::all();
        $userTotal = User::all();
        return Inertia::render('admin/penggunapage', [
            'stats' => [
                'total_destinasi' => $destinasi->count(),
                'total_ulasan' => $destinasi->sum(fn($d) => $d->ulasan->count()),
                'average_rating' => round($destinasi->avg(fn($d) => $d->ulasan->avg('rating')), 2),
                'total_users' => $userTotal->count(),
            ],
            'destinasi' => $destinasi,
            'users' => $users,
        ]);
    }
}

