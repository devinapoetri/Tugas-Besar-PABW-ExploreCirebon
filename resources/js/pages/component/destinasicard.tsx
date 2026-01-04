import { Link } from "@inertiajs/react"

interface destinasi {
  id: number
  nama: string
  lokasi: string
  telepon?: string | null
  gambar: string
  kategori: 'budaya' | 'kuliner' | 'religi'
  rata_rating?: number | null
}


export default function DestinasiCard({ item }: { item: destinasi }) {
  const rating = item.rata_rating ?? 0
  const ratingFloor = Math.floor(rating)

  return (
    <div className="group bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 border border-white/20">
      <div className="relative w-full h-64 overflow-hidden">
        <img
          src={`/storage/${item.gambar}`} alt={item.nama}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#212859]/60 to-transparent" />
      </div>

      <div className="p-6 flex flex-col justify-between flex-1">
        <div className="space-y-3">
          <h3 className="font-bold text-lg text-white">{item.nama}</h3>

          <div className="flex items-center gap-2">
            {item.rata_rating && item.rata_rating > 0 ? (
              <>
                <div className="text-yellow-400 text-base flex gap-1">
                  {[1, 2, 3, 4, 5].map((i) =>
                    i <= ratingFloor ? (
                      <i key={i} className="fa-solid fa-star" />
                    ) : (
                      <i key={i} className="fa-regular fa-star" />
                    )
                  )}
                </div>
                <span className="text-sm">{item.rata_rating}</span>
              </>
            ) : (
              <span className="text-sm text-white/70">Belum ada ulasan</span>
            )}
          </div>


          <div className="flex items-center text-sm text-white/80">
            <i className="fa-solid fa-location-dot mr-2" />
            {item.lokasi.split(' ').slice(0, 2).join(' ')}
          </div>

          <div className="flex items-center text-sm text-white/80">
            <i className="fa-solid fa-phone mr-2" />
            {item.telepon ?? '-'}
          </div>
        </div>

        <div className="pt-6">
          <Link
            href={`/destinasi/${item.id}`}
            className="px-5 py-2.5 rounded-[10px] bg-[#4e86ff] hover:bg-[#0f3e74] text-sm font-semibold"
          >
            Lihat Detail
          </Link>
        </div>
      </div>
    </div>
  )
}
