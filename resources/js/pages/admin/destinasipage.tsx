import React, { useState } from 'react';
import StatsHeader from './statsheader';
import { statsData, destinasiData } from '../data/dashboardDummy';
import DestinasiModal from '../component/destinasimodal';
import Sidebar from '../component/sidebar-dashboard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Eye, MoreVertical, Pencil, Trash2 } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { router } from '@inertiajs/react';
import DetailModal from '../component/detailmodal';
import { Destinasi } from '../data/destinasiDummy';

interface Statistics {
    stats: {
        total_destinasi: number;
        total_ulasan: number;
        average_rating: number;
        total_users: number;
    }
    destinasi: Array<any>;
}

const DestinasiPage = (props: Statistics) => {
    const { stats, destinasi } = props;
    const statsArray = [
        { title: 'Destinasi', value: stats.total_destinasi, icon: '🏞️', color: 'from-blue-500 to-blue-700' },
        { title: 'Ulasan', value: stats.total_ulasan, icon: '📝', color: 'from-purple-500 to-purple-700' },
        { title: 'Rating', value: stats.average_rating, icon: '⭐', color: 'from-yellow-400 to-yellow-600' },
        { title: 'Pengguna', value: stats.total_users, icon: '👤', color: 'from-green-500 to-green-700' },
    ];

    const [modalOpen, setModalOpen] = useState(false);
    const [modalContent, setModalContent] = useState<React.ReactNode>(null);
    const [modalTitle, setModalTitle] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [search, setSearch] = useState('');
    const handleShowDetail = (row: any) => {

        setModalTitle(`Detail Destinasi`);
        setModalContent(

            <div className="grid grid-cols-2 gap-2">
                <img src={`/storage/${row.gambar}`} alt={row.nama} className="col-span-2 w-80 h-auto rounded-lg" />
                <p className="font-semibold">Nama:</p>
                <p>{row.nama}</p>

                <p className="font-semibold">Kategori:</p>
                <p>{row.kategori}</p>

                <p className="font-semibold">Lokasi:</p>
                <p>{row.lokasi}</p>

                <p className="font-semibold">Kontak:</p>
                <p>{row.kontak}</p>

                <p className="font-semibold">Harga:</p>
                <p>{row.harga}</p>

                <p className="font-semibold">Jam Operasional:</p>
                <p>{row.jamOprasional}</p>

                <p className="font-semibold col-span-2">Deskripsi:</p>
                <p className="col-span-2">{row.deskripsi}</p>
            </div>
        );
        setModalOpen(true);
    };

    const handleEdit = (row: any) => {
        setEditData(row);
        setEditModalOpen(true);
    };
    const [editModalOpen, setEditModalOpen] = useState(false);
    const [editData, setEditData] = useState<any>(null);


    const handleDelete = (id: number) => {
        if (!confirm('Yakin ingin menghapus destinasi ini?')) return;

        router.delete(`/admin/destinasipage/${id}`, {
            onSuccess: () => {
                console.log('Destinasi berhasil dihapus');
                router.reload(); 
            },
            onError: () => {
                alert('Gagal menghapus destinasi');
            },
        });
    };

    const filteredDestinasi = destinasi.filter((dest) => {
        return dest.nama.toLowerCase().includes(search.toLowerCase());
    });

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
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <h1 className="text-2xl font-bold text-white">Kelola Destinasi</h1>
                    <button
                        onClick={() => setShowModal(true)}
                        className="h-10 w-48 rounded-xl bg-[#4e86ff] font-bold text-white hover:bg-[#0f3e74]"
                    >
                        Tambah Destinasi
                    </button>
                    <DestinasiModal
                        open={showModal}
                        onClose={() => setShowModal(false)}
                        onSubmit={() => alert('done')}
                    />
                </div>
                <Card className="border-none shadow-xl shadow-[#CFE6FF] dark:shadow-black/20">
                    <CardHeader>
                        <CardTitle className="px-2 text-[#1C398E] dark:text-[#F1F5F9]">
                            Data Destinasi
                        </CardTitle>
                        <div className="flex flex-col md:flex-row justify-between py-3 gap-4 ">
                            <Input
                                type="search"
                                className="w-full md:w-52 rounded-2xl text-[#1C398E] placeholder:text-blue-500 dark:text-[#F1F5F9] dark:placeholder:text-[#F1F5F9]"
                                placeholder="Cari destinasi..."
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b border-blue-300 dark:border-[#1C398E]">
                                        <th className="px-4 py-3 text-left text-sm font-semibold text-[#1C398E] dark:text-[#F1F5F9]">
                                            Nama
                                        </th>
                                        <th className="px-4 py-3 text-left text-sm font-semibold text-[#1C398E] dark:text-[#F1F5F9]">
                                            Kategori
                                        </th>
                                        <th className="px-4 py-3 text-left text-sm font-semibold text-[#1C398E] dark:text-[#F1F5F9]">
                                            Lokasi
                                        </th>
                                        <th className="px-4 py-3 text-left text-sm font-semibold text-[#1C398E] dark:text-[#F1F5F9]">
                                            Kontak
                                        </th>
                                        <th className="px-4 py-3 text-left text-sm font-semibold text-[#1C398E] dark:text-[#F1F5F9]">
                                            Jam Operasional
                                        </th>
                                        <th className="px-4 py-3 text-left text-sm font-semibold text-[#1C398E] dark:text-[#F1F5F9]">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredDestinasi.length > 0 ? (
                                        filteredDestinasi.map((row) => (
                                            <tr
                                                key={row.id}
                                                className="border-b border-[#CFE6FF] transition-colors duration-200 hover:bg-gray-50 dark:border-[#1C398E] dark:hover:bg-[#1C398E]/30"
                                            >
                                                <td className="px-4 py-3 text-sm text-[#1C398E] dark:text-[#F1F5F9]">
                                                    {row.nama}
                                                </td>
                                                <td className="px-4 py-3 text-sm text-[#1C398E] dark:text-[#F1F5F9]">
                                                    {row.kategori}
                                                </td>
                                                <td className="px-4 py-3 text-sm text-[#1C398E] dark:text-[#F1F5F9]">
                                                    {row.lokasi}
                                                </td>

                                                <td className="px-4 py-3 text-sm text-[#1C398E] dark:text-[#F1F5F9]">
                                                    {row.kontak}
                                                </td>
                                                <td className="px-4 py-3 text-sm text-[#1C398E] dark:text-[#F1F5F9]">
                                                    {row.jamOprasional}
                                                </td>
                                                <td className="px-4 py-3">
                                                    <div className="flex items-center gap-2">

                                                        <DropdownMenu
                                                            modal={false}
                                                        >
                                                            <DropdownMenuTrigger
                                                                asChild
                                                            >
                                                                <Button
                                                                    size="sm"
                                                                    variant="ghost"
                                                                    className="rounded-2xl hover:bg-blue-100 dark:hover:bg-white/10"
                                                                >
                                                                    <MoreVertical
                                                                        size={
                                                                            16
                                                                        }
                                                                    />
                                                                </Button>
                                                            </DropdownMenuTrigger>
                                                            <DropdownMenuContent
                                                                align="start"
                                                                className="z-50 w-40 rounded-xl border-none bg-white/80"
                                                            >
                                                                <DropdownMenuItem
                                                                    onClick={() =>
                                                                        handleShowDetail(
                                                                            row,
                                                                        )
                                                                    }
                                                                    className="cursor-pointer text-[#1C398E] focus:rounded-xl focus:bg-blue-300 focus:text-white"
                                                                >
                                                                    <Eye
                                                                        size={
                                                                            16
                                                                        }
                                                                        className="mr-2"
                                                                    />
                                                                    Detail
                                                                </DropdownMenuItem>
                                                                <DropdownMenuItem
                                                                    onClick={() =>
                                                                        handleEdit(row)}
                                                                    className="cursor-pointer text-green-600 focus:rounded-xl focus:bg-green-300 focus:text-white"
                                                                >
                                                                    <Pencil size={16} className="mr-2" />
                                                                    Edit
                                                                </DropdownMenuItem>
                                                                <DropdownMenuItem
                                                                    onClick={() =>
                                                                        handleDelete(
                                                                            row.id,
                                                                        )
                                                                    }
                                                                    className="cursor-pointer text-red-400 focus:rounded-xl focus:bg-red-400 focus:text-white"
                                                                >
                                                                    <Trash2
                                                                        size={
                                                                            16
                                                                        }
                                                                        className="mr-2"
                                                                    />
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
                    <DestinasiModal
                        open={editModalOpen}
                        onClose={() => setEditModalOpen(false)}
                        initialData={editData}
                        onSubmit={(updatedData: any) => {
                            router.put(`/admin/destinasipage/${updatedData.id}`, updatedData, {
                                onSuccess: () => {
                                    setEditModalOpen(false);
                                    router.reload();
                                },
                                onError: () => alert('Gagal mengupdate destinasi'),
                            });
                        }}
                    />

                    <DetailModal open={modalOpen} onClose={() => setModalOpen(false)} title={modalTitle} content={modalContent} />
                </Card>
            </main>
        </div>
    );
};


export default DestinasiPage;
