export type Destinasi = {
  id_destinasi: number
  nama: string
  lokasi: string
  telepon: string | null
  gambar: string
  rata_rating: number | null
}

export const budaya: Destinasi[] = [
  {
    id_destinasi: 1,
    nama: 'Keraton Kasepuhan',
    lokasi: 'Kota Cirebon',
    telepon: '0231-123456',
    gambar: 'kasepuhan.jpg',
    rata_rating: 4.6,
  },
  {
    id_destinasi: 2,
    nama: 'Keraton Kanoman',
    lokasi: 'Kota Cirebon',
    telepon: '0231-654321',
    gambar: 'kanoman.jpg',
    rata_rating: 4.4,
  },
  
  {
    id_destinasi: 3,
    nama: 'Keraton Kacirebonan',  
    lokasi: 'Kota Cirebon',
    telepon: null,
    gambar: 'kacirebonan.jpg',
    rata_rating: 4.2,
  },
]

export const kuliner: Destinasi[] = [
  {
    id_destinasi: 1,
    nama: 'Nasi Jamblang Ibu Nur',
    lokasi: 'Kota Cirebon',
    telepon: '0231-987654',
    gambar: 'nasi_jamblang.jpg',
    rata_rating: 4.6,
  },
  {
    id_destinasi: 2,
    nama: 'Empal Gentong H. Apud',  
    lokasi: 'Kota Cirebon',
    telepon: '0231-456789',
    gambar: 'empal_gentong.jpg',
    rata_rating: 4.5,
  },
  {
    id_destinasi: 3,
    nama: 'Tahu Gejrot Pak Jabrik', 
    lokasi: 'Kota Cirebon',
    telepon: null,
    gambar: 'tahu_gejrot.jpg',
    rata_rating: 4.3,
  },

]

export const religi: Destinasi[] = [
  {
    id_destinasi: 1,
    nama: 'Masjid Agung Sang Cipta Rasa',
    lokasi: 'Cirebon',
    telepon: '0231-112233',
    gambar: 'masjid_agung.jpg',
    rata_rating: 4.7,
  },
  {
    id_destinasi: 2,
    nama: 'Vihara Dewi Welas Asih', 
    lokasi: 'Cirebon',
    telepon: '0231-332211',
    gambar: 'vihara_dewi_welas_asih.jpg',
    rata_rating: 4.5, 
  },
  {
    id_destinasi: 3,
    nama: 'Gereja Immanuel Cirebon',
    lokasi: 'Cirebon',
    telepon: null,
    gambar: 'gereja_immanuel.jpg',
    rata_rating: 4.4,
  },
]
