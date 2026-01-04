import React, { useState } from 'react';
import StatsHeader from './statsheader';
import { statsData, ulasanData } from '../data/dashboardDummy';
import Sidebar from '../component/sidebar-dashboard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { MoreVertical, Trash2 } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { router } from '@inertiajs/react';

interface ulasan {
  stats: {
    total_destinasi: number;
    total_ulasan: number;
    average_rating: number;
    total_users: number;
  }
  ulasan: Array<any>;
}

const handleDelete = (id: number) => {
  if (!confirm('Yakin ingin menghapus ulasan ini?')) return;

  router.delete(`/admin/ulasanpage/${id}`, {
    preserveScroll: true,
  });
};

const UlasanPage = (props: ulasan) => {
  const [search, setSearch] = useState('');
  const { stats, ulasan } = props;
  const statsArray = [
    { title: 'Destinasi', value: stats.total_destinasi, icon: '🏞️', color: 'from-blue-500 to-blue-700' },
    { title: 'Ulasan', value: stats.total_ulasan, icon: '📝', color: 'from-purple-500 to-purple-700' },
    { title: 'Rating', value: stats.average_rating, icon: '⭐', color: 'from-yellow-400 to-yellow-600' },
    { title: 'Pengguna', value: stats.total_users, icon: '👤', color: 'from-green-500 to-green-700' },
  ];

  const filteredUlasan = ulasan.filter((item) => {
    const keyword = search.toLowerCase();
    return (
      item.komentar.toLowerCase().includes(keyword) ||
      item.user?.name.toLowerCase().includes(keyword) ||
      item.destinasi?.nama.toLowerCase().includes(keyword)
    );
  });

  return (
    <div className="flex h-screen text-white">
      <Sidebar />

      <main
        className="flex-1 overflow-y-auto p-6 flex flex-col space-y-6"
        style={{
          background:
            'linear-gradient(to bottom, #171D47, #1B2052, #1E245C, #2E346B, #3F457F)',
        }}
      >
        <StatsHeader stats={statsArray} />

        <h1 className="text-2xl font-bold text-white">Kelola Ulasan</h1>

        <Card className="border-none shadow-xl">
          <CardHeader>
            <CardTitle>Data Ulasan</CardTitle>
            <Input
              className="w-full md:w-52 rounded-2xl text-[#1C398E] placeholder:text-blue-500 dark:text-[#F1F5F9] dark:placeholder:text-[#F1F5F9]"
              placeholder="Cari ulasan..."
              onChange={(e) => setSearch(e.target.value)}
            />
          </CardHeader>

          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-blue-300 dark:border-[#1C398E]">
                    <th className="px-4 py-3 text-left text-sm font-semibold text-[#1C398E] dark:text-[#F1F5F9]">
                      Destinasi
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-[#1C398E] dark:text-[#F1F5F9]">
                      Username
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-[#1C398E] dark:text-[#F1F5F9]">
                      Komentar
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-[#1C398E] dark:text-[#F1F5F9]">
                      Rating
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-[#1C398E] dark:text-[#F1F5F9]">
                      Tanggal
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-[#1C398E] dark:text-[#F1F5F9]">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUlasan.length > 0 ? (
                    filteredUlasan.map((row) => (
                      <tr
                        key={row.id}
                        className="border-b border-[#CFE6FF] transition-colors duration-200 hover:bg-gray-50 dark:border-[#1C398E] dark:hover:bg-[#1C398E]/30"
                      >
                        <td className="px-4 py-3 text-sm text-[#1C398E] dark:text-[#F1F5F9]">
                          {row.destinasi?.nama}
                        </td>
                        <td className="px-4 py-3 text-sm text-[#1C398E] dark:text-[#F1F5F9]">
                          {row.user?.name}
                        </td>
                        <td className="px-4 py-3 text-sm text-[#1C398E] dark:text-[#F1F5F9]">
                          {row.komentar}
                        </td>
                        <td className="px-4 py-3 text-sm text-[#1C398E] dark:text-[#F1F5F9]">
                          {row.rating}
                        </td>
                        <td className="px-4 py-3 text-sm text-[#1C398E] dark:text-[#F1F5F9]">
                          {row.created_at}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">

                            <DropdownMenu modal={false}>
                              <DropdownMenuTrigger asChild>
                                <Button size="sm" variant="ghost" className="rounded-2xl hover:bg-blue-100 dark:hover:bg-white/10" >
                                  <MoreVertical size={16} />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="start" className="z-50 w-40 rounded-xl border-none bg-white/80">
                                <DropdownMenuItem
                                  onClick={() =>
                                    handleDelete(row.id)} className="cursor-pointer text-red-400 focus:rounded-xl focus:bg-red-400 focus:text-white">
                                  <Trash2 size={16} className="mr-2" />
                                  Delete
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan={6}
                        className="py-10 text-center text-gray-400 italic"
                      >
                        Destinasi dengan kata kunci "
                        {search}" tidak ditemukan.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </main >
    </div >
  );
}
export default UlasanPage;
