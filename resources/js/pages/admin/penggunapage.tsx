import React, { useState } from 'react';
import StatsHeader from './statsheader';
import { statsData } from '../data/dashboardDummy';
import Sidebar from '../component/sidebar-dashboard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Eye, MoreVertical, Trash2 } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { router } from '@inertiajs/react';
import DetailModal from '../component/detailmodal';

interface User {
  stats: {
    total_destinasi: number;
    total_ulasan: number;
    average_rating: number;
    total_users: number;
  }
  users: Array<{
    id: number;
    name: string;
    email: string;
    joined_at: string;
    total_ulasan: number;
  }>;
}

const UserPage = (props: User) => {
  const { stats, users } = props;
  const [search, setSearch] = useState('');
  const statsArray = [
    { title: 'Destinasi', value: stats.total_destinasi, change: '+0%', icon: '🏞️', color: 'from-blue-500 to-blue-700' },
    { title: 'Ulasan', value: stats.total_ulasan, change: '+0%', icon: '📝', color: 'from-purple-500 to-purple-700' },
    { title: 'Rating', value: stats.average_rating, change: '+0%', icon: '⭐', color: 'from-yellow-400 to-yellow-600' },
    { title: 'Pengguna', value: stats.total_users, change: '+0%', icon: '👤', color: 'from-green-500 to-green-700' },
  ];

  const filteredUsers = users.filter((user) => {
    const keyword = search.toLowerCase();
    return (
      user.name.toLowerCase().includes(keyword) ||
      user.email.toLowerCase().includes(keyword)
    );
  });

  const [modalOpen, setModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState<React.ReactNode>(null);
  const [modalTitle, setModalTitle] = useState('');
  const [showModal, setShowModal] = useState(false);
  const handleShowDetail = (row: any) => {
    setModalTitle(`Detail Pengguna`);
    setModalContent(
      <div className="grid grid-cols-2 gap-3 text-sm">
        <p className="font-semibold">Nama</p>
        <p>{row.name}</p>

        <p className="font-semibold">Email</p>
        <p>{row.email}</p>

        <p className="font-semibold">Tanggal Bergabung</p>
        <p>{row.joined_at}</p>

        <p className="font-semibold">Jumlah Ulasan</p>
        <p>{row.total_ulasan}</p>
      </div>
    );
    setModalOpen(true);
  };


  const handleDelete = (id: number) => {
    if (!confirm('Yakin ingin menghapus user ini?')) return;

    router.delete(`/admin/users/${id}`, {
      preserveScroll: true,
    });
  };

  return (
    <div className="flex h-screen text-white">
      <Sidebar />
      <main
        className="flex-1 overflow-y-auto p-6 flex flex-col space-y-6"
        style={{
          background: 'linear-gradient(to bottom, #171D47, #1B2052, #1E245C, #2E346B, #3F457F)',
        }}
      >
        <StatsHeader stats={statsArray} />

        <h1 className="text-2xl font-bold text-white">Kelola Pengguna</h1>

        <Card className="border-none shadow-xl">
          <CardHeader>
            <CardTitle>Data Pengguna</CardTitle>
            <Input
              className="w-full md:w-52 rounded-2xl text-[#1C398E] placeholder:text-blue-500 dark:text-[#F1F5F9] dark:placeholder:text-[#F1F5F9]"
              placeholder="Cari pengguna..."
              onChange={(e) => setSearch(e.target.value)}
            />
          </CardHeader>

          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-blue-300 dark:border-[#1C398E]">
                    <th className="px-4 py-3 text-left text-sm font-semibold text-[#1C398E] dark:text-[#F1F5F9]">Username</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-[#1C398E] dark:text-[#F1F5F9]">Email</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-[#1C398E] dark:text-[#F1F5F9]">Tanggal Join</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-[#1C398E] dark:text-[#F1F5F9]">Jumlah Ulasan</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-[#1C398E] dark:text-[#F1F5F9]">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.length > 0 ? (
                    filteredUsers.map((user) => (
                      <tr key={user.id} className="border-b border-[#CFE6FF] transition-colors duration-200 hover:bg-gray-50 dark:border-[#1C398E] dark:hover:bg-[#1C398E]/30">
                        <td className="px-4 py-3 text-sm text-[#1C398E] dark:text-[#F1F5F9]">{user.name}</td>
                        <td className="px-4 py-3 text-sm text-[#1C398E] dark:text-[#F1F5F9]">{user.email}</td>
                        <td className="px-4 py-3 text-sm text-[#1C398E] dark:text-[#F1F5F9]">{user.joined_at}</td>
                        <td className="px-4 py-3 text-sm text-[#1C398E] dark:text-[#F1F5F9]">{user.total_ulasan}</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <DropdownMenu modal={false}>
                              <DropdownMenuTrigger asChild>
                                <Button size="sm" variant="ghost" className="rounded-2xl hover:bg-blue-100 dark:hover:bg-white/10">
                                  <MoreVertical size={16} />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="start" className="z-50 w-40 rounded-xl border-none bg-white/80">
                                <DropdownMenuItem onClick={() => handleShowDetail(user)} className="cursor-pointer text-[#1C398E] focus:rounded-xl focus:bg-blue-300 focus:text-white">
                                  <Eye size={16} className="mr-2" />
                                  Detail
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => handleDelete(user.id)} className="cursor-pointer text-red-400 focus:rounded-xl focus:bg-red-400 focus:text-white">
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
                      <td colSpan={5} className="py-10 text-center text-gray-400 italic">
                        Pengguna dengan kata kunci "{search}" tidak ditemukan.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
        <DetailModal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          title={modalTitle}
          content={modalContent}
        />

      </main>
    </div>
  );
};

export default UserPage;
