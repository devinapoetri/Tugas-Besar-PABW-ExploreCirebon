import { MapPin, Clock, Phone, Tag, Star, Calendar, Navigation } from 'lucide-react';
import { useState } from 'react';
import { Head } from '@inertiajs/react';
import Navbar from '@/pages/component/navbar';
import Footer from '@/pages/component/footer';
import UlasanModal from '@/pages/component/ulasanmodal';
import LeafletMap from '@/pages/component/leafletmaps';
import InfoCard from './component/infocard';

interface destinasi {
  id: number;
  nama: string;
  lokasi: string;
  kontak?: string;
  gambar?: string;
  kategori: 'Budaya' | 'Kuliner' | 'Religi';
  rata_rating?: number | null;
  totalUlasan?: number | null;
  latitude?: number;
  longitude?: number;
  jamOprasional?: string;
  harga?: string;
  deskripsi?: string;
}

interface Ulasan {
  id: number;
  komentar: string;
  rating: number;
  created_at: string;
  user_id: number;
  name?: string;
  avatar?: string;
  destinasi_id: number;
}


interface Props {
  destinasi: destinasi;
  ulasan: Ulasan[];
}

export default function DetailDestinasi({ destinasi, ulasan }: Props) {
  const [openUlasan, setOpenUlasan] = useState(false);

  return (
    <div className="min-h-screen pt-10 bg-[linear-gradient(to_bottom,_#171D47,_#1B2052,_#1E245C,_#2E346B,_#3F457F)] text-white">
      <Head title={destinasi.nama} />
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="relative mb-8 mt-8">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-3 text-white">{destinasi.nama}</h1>
              <div className="flex items-center gap-4 text-gray-300">
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4 text-white" />
                  <span className="text-sm">{destinasi.lokasi}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full border border-[#F5DEB3]/30">
              <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              <span className="font-bold text-lg">{destinasi.rata_rating ?? '-'}</span>
              <span className="text-sm text-gray-300">({destinasi.totalUlasan ?? 0} ulasan)</span>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {destinasi.gambar && (
              <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
                <img
                  src={`/storage/${destinasi.gambar}`} alt={destinasi.nama}

                  className="w-full h-[420px] opacity-70  object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171D47]/60 via-transparent to-transparent" />
                <div className="absolute top-6 right-6 flex items-center gap-2 bg-white text-[#171D47] px-4 py-2 rounded-full font-semibold shadow-lg">
                  <Tag className="w-4 h-4" />
                  <span>{destinasi.kategori}</span>
                </div>
              </div>
            )}

            <div className="bg-[#1B2052] p-8 rounded-2xl border border-[#F5DEB3]/20 shadow-xl">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <span className="w-1 h-6 bg-white rounded-full"></span> Tentang Destinasi
              </h2>
              <p className="text-gray-300 leading-relaxed text-lg">{destinasi.deskripsi ?? '-'}</p>
            </div>

            <div className="bg-[#1B2052] p-8 rounded-2xl border border-[#F5DEB3]/20 shadow-xl">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <span className="w-1 h-6 bg-white rounded-full"></span> Lokasi & Peta
              </h2>
              <LeafletMap
                lat={destinasi.latitude ?? 0}
                lng={destinasi.longitude ?? 0}
                popupText={destinasi.nama}
              />
              <div className="mt-4 justify-center">
                <a
                  href={`https://www.google.com/maps?q=${destinasi.latitude},${destinasi.longitude}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3 rounded-xl font-semibold h-12 w-60 bg-[#4e86ff] text-white hover:bg-[#0f3e74]"
                >
                  <Navigation className="w-4 h-4" />
                  Buka di Google Maps
                </a>
              </div>
            </div>

            <div className="bg-[#1B2052] p-8 rounded-2xl border border-white/20 shadow-xl">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <span className="w-1 h-6 bg-white rounded-full"></span> Ulasan Pengunjung
              </h2>

              {ulasan.length === 0 ? (
                <div className="text-center py-12 text-white/60">
                  <p className="text-lg mb-2 pt-4">
                    Belum terdapat ulasan untuk destinasi ini.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {ulasan.map((u) => (
                    <div
                      key={u.id}
                      className="bg-[#2E346B]/50 p-6 rounded-xl border border-white/10 hover:border-white/30 transition-all duration-300"
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-white/70 flex items-center justify-center font-bold text-sm flex-shrink-0 text-[#171D47]">
                          <h3 className="font-semibold text-lg text-black/60">
                            {u.name && u.name.charAt(0).toUpperCase()}
                          </h3>
                        </div>

                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="font-semibold text-lg">{u.name}</h3>

                            <div className="flex items-center gap-1">
                              {[...Array(u.rating)].map((_, i) => (
                                <Star
                                  key={i}
                                  className="w-4 h-4 fill-[#FFD700] text-[#FFD700]"
                                />
                              ))}
                            </div>
                          </div>

                          <p className="text-gray-300 mb-2">{u.komentar}</p>

                          <div className="flex items-center gap-2 text-xs text-gray-500">
                            <Calendar className="w-3 h-3" />
                            <span>
                              {u.created_at.substring(0, 16).replace('T', ' ')}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <button
                onClick={() => setOpenUlasan(true)}
                className="mt-4 flex items-center justify-center gap-2 py-3 h-12 w-60 rounded-xl bg-[#4e86ff] font-bold text-white hover:bg-[#0f3e74]"
              >
                Tambahkan Ulasan
              </button>

              <UlasanModal
                open={openUlasan}
                onClose={() => setOpenUlasan(false)}
                destinasiId={destinasi.id}
              />
            </div>

          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-[#1B2052] p-8 rounded-2xl border border-[#F5DEB3]/20 shadow-xl">
              <h2 className="text-2xl font-bold mb-6">Informasi</h2>

              <InfoCard icon={<Clock className="w-5 h-5" />} label="Jam Operasional" value={destinasi.jamOprasional ?? '-'} />
              <InfoCard icon={<Phone className="w-5 h-5" />} label="Harga Tiket" value={`Rp ${destinasi.harga ?? '-'}`} />
              <InfoCard icon={<MapPin className="w-5 h-5" />} label="Kontak" value={destinasi.kontak ?? '-'} />

              <div className="mt-6 pt-6 border-t border-white/20">
                <p className="text-sm text-gray-400 text-center">
                  💡 Tips: Datang pagi hari untuk menghindari keramaian
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
