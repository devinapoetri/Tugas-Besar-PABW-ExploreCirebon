import { Head } from '@inertiajs/react'
import Navbar from '@/pages/component/navbar'
import Footer from '@/pages/component/footer'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import DestinasiCard from './component/destinasicard'
import { budaya, kuliner, religi } from './data/destinasiDummy'

interface destinasi {
  id: number
  nama: string
  lokasi: string
  telepon?: string | null
  gambar: string
  kategori: 'budaya' | 'kuliner' | 'religi'
  rata_rating?: number | null
}

export default function Destinasi({ destinasi = [] }: { destinasi?: destinasi[] }) {
  const budaya = destinasi.filter(d => d.kategori.toLowerCase() === 'budaya')
  const kuliner = destinasi.filter(d => d.kategori.toLowerCase() === 'kuliner')
  const religi = destinasi.filter(d => d.kategori.toLowerCase() === 'religi')

  return (
    <>
      <Navbar />
      <Head title="Destinasi | Explore Cirebon" />
      <main
        className="min-h-screen overflow-y-auto scroll-smooth text-[#f0f3ff]"
        style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          background: 'linear-gradient(to bottom, #171D47, #1B2052, #1E245C, #2E346B, #3F457F)',
        }}
      >

        <section className="max-w-7xl mx-auto px-6 py-20">
          <Tabs defaultValue="budaya">
            <TabsList className="mx-auto mb-16 bg-transparent border-b border-white/30">
              <TabsTrigger value="budaya">Budaya</TabsTrigger>
              <TabsTrigger value="kuliner">Kuliner</TabsTrigger>
              <TabsTrigger value="religi">Religi</TabsTrigger>
            </TabsList>

            <TabsContent value="budaya">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {budaya.map((item) => (
                  <DestinasiCard key={item.id} item={item} />
                ))}
                {budaya.length === 0 && (
                  <div className="col-span-full text-center pt-50 py-20 text-white/90 text-xl">
                    Belum ada destinasi budaya  
                  </div>
                )}

              </div>
            </TabsContent>

            <TabsContent value="kuliner">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {kuliner.map((item) => (
                  <DestinasiCard key={item.id} item={item} />

                ))}
                                {kuliner.length === 0 && (
                  <div className="col-span-full text-center pt-50 py-20 text-white/90 text-xl">
                    Belum ada destinasi kuliner
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="religi">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {religi.map((item) => (
                  <DestinasiCard key={item.id} item={item} />
                ))}
                {religi.length === 0 && (
                  <div className="col-span-full text-center pt-50 py-20 text-white/90 text-xl">
                    Belum ada destinasi religi
                  </div>
                )}
              </div>
            </TabsContent>
          </Tabs>
        </section>
      </main>

      <Footer />
    </>
  )
};

