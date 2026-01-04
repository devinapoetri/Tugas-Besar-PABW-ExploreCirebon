<?php

namespace App\Http\Controllers;
use App\Models\Destinasi;
use App\Models\Ulasan;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function dashboard()
    {
        $destinasiCount = Destinasi::count();
        $ulasanCount = Ulasan::count();
        $ratingAvg = round(Ulasan::avg('rating'), 2);
        $userCount = User::count();

        $ratingChartData = Ulasan::select(
            DB::raw('MONTH(created_at) as bulan'),
            DB::raw('AVG(rating) as rating')
        )
        ->groupBy(DB::raw('MONTH(created_at)'))
        ->orderBy(DB::raw('MONTH(created_at)'))
        ->get()
        ->map(function($item){
            $months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
            return [
                'bulan' => $months[$item->bulan - 1],
                'rating' => round($item->rating, 2)
            ];
        });

        $categoryChartData = Destinasi::select('kategori', DB::raw('COUNT(*) as value'))
            ->groupBy('kategori')
            ->get()
            ->map(function($item){
                $colors = [
                    'Budaya' => '#3B82F6',
                    'Kuliner' => '#8B5CF6',
                    'Religi' => '#FACC15',
                ];
                return [
                    'name' => $item->kategori,
                    'value' => $item->value,
                    'color' => $colors[$item->kategori] ?? '#ccc'
                ];
        });



        $stats = [
            [
                'title' => 'Destinasi',
                'value' => $destinasiCount, 
                'icon' => '🏞️',
                'color' => 'from-blue-500 to-blue-700',
            ],
            [
                'title' => 'Ulasan',
                'value' => $ulasanCount,
                'icon' => '📝',
                'color' => 'from-purple-500 to-purple-700',
            ],
            [
                'title' => 'Rating',
                'value' => $ratingAvg,
                'icon' => '⭐',
                'color' => 'from-yellow-400 to-yellow-600',
            ],
            [
                'title' => 'Pengguna',
                'value' => $userCount,
                'icon' => '👤',
                'color' => 'from-green-500 to-green-700',
            ],
        ];
        $stats = [
            'destinasiCount' => Destinasi::count(),
            'ulasanCount' => Ulasan::count(),
            'ratingAvg' => Ulasan::avg('rating') ?? 0,
            'userCount' => User::count(),
        ];

        return inertia('dashboard', [
            'stats' => $stats,
            'categoryChartData' => $categoryChartData,
            'ratingChartData' => $ratingChartData,
        ]);

    }
}