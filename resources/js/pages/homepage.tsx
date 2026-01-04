import { Head, Link } from '@inertiajs/react';
import { useState, useEffect } from 'react';

import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

import Navbar from '@/pages/component/navbar';
import Footer from '@/pages/component/footer';
import GalleryCarousel from './component/carousel';

export default function Homepage() {


    useEffect(() => {
        const map = L.map('map').setView([-6.732, 108.552], 13);

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; OpenStreetMap contributors',
        }).addTo(map);

        setTimeout(() => {
            map.invalidateSize();
        }, 300);

        return () => {
            map.remove();
        };
    }, []);

    return (
        <main
            className="min-h-screen overflow-y-auto scroll-smooth text-[#f0f3ff]"
            style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                background: 'linear-gradient(to bottom, #171D47, #1B2052, #1E245C, #2E346B, #3F457F)',
            }}
        >
            <Navbar />
            <section className="flex h-screen items-center justify-center py-16 text-center">
                <div className="origin-top px-4">
                    <h1 className="mb-4 pt-24 text-4xl font-semibold">
                        Halo, Selamat Datang di Kota Cirebon!
                    </h1>
                    <p className="text-lg font-medium">
                        Yuk Jelajahi Kota Cirebon, Kota Wali yang kaya akan
                        sejarah, tradisi, dan pesona budaya yang tiada duanya!
                    </p>
                    <a href="#kategori">
                        <button className="mt-6 rounded-full bg-[#f0f3ff] px-5 py-2 font-bold text-[#3c3a99] hover:text-blue-500 transition-colors">
                            Ayo Jelajahi!
                        </button>
                    </a>
                </div>
            </section>

            <section id="profil" className="py-16">
                <div className="mx-auto flex max-w-6xl flex-col gap-16 px-4 md:flex-row">
                    <div
                        id="map"
                        className="relative z-10 h-[300px] w-full rounded-xl bg-gray-600 md:w-2/5"
                    />
                    <div className="md:w-1/2">
                        <h2 className="mb-8 text-3xl font-bold">
                            Tentang Cirebon
                        </h2>
                        <p className="leading-relaxed">
                            Cirebon merupakan salah satu kota di pesisir utara Jawa Barat yang memiliki daya tarik unik
                            sebagai tempat bertemunya beragam budaya Sunda, Jawa, Arab, Tionghoa, hingga Eropa. Perpaduan
                            budaya ini membentuk identitas Cirebon yang khas, tercermin dalam sejarahnya yang kaya,
                            arsitektur keraton yang megah, tradisi lokal yang masih terjaga, hingga kuliner legendaris
                            yang menggugah selera. Tak hanya itu, Cirebon juga menawarkan pesona wisata alam dan religi
                            yang menjadikannya destinasi menarik bagi wisatawan dari berbagai penjuru.
                        </p>
                    </div>
                </div>
            </section>

            <section
                id="kategori"
                className="flex min-h-screen items-center justify-center py-20"
            >
                <div className="container mx-auto px-8">
                    <h1 className="mb-4 text-center text-3xl font-bold">
                        Jelajahi Wisata Cirebon
                    </h1>
                    <p className="mx-auto mb-14 max-w-2xl text-center text-white/80 leading-relaxed">
                        Pilih kategori wisata favoritmu dan temukan keindahan sejarah, cita rasa
                        kuliner, serta wisata religi khas Kota Cirebon.
                    </p>

                    <div className="grid gap-8 px-6 md:grid-cols-3">
                        <Link
                            href="/destinasi"
                            className="group relative overflow-hidden rounded-[14px] transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
                        >
                            <img
                                src="https://posmetro.co.id/wp-content/uploads/2024/09/merdeka.jpg"
                                className="h-64 w-full object-cover transition-all duration-500 group-hover:scale-110"
                                alt="Wisata Budaya Cirebon"
                            />

                            <div className="absolute inset-0 bg-black/30 transition-all duration-300 group-hover:bg-black/55" />

                            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
                                <h2 className="translate-y-6 text-3xl font-bold text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                                    Budaya
                                </h2>
                                <p className="mt-2 text-sm text-white/80 opacity-0 transition-all duration-500 group-hover:opacity-100">
                                    Sejarah dan Kearifan Lokal
                                </p>
                            </div>
                        </Link>

                        <Link
                            href="/destinasi"
                            className="group relative overflow-hidden rounded-[14px] transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
                        >
                            <img
                                src="https://nabanizer.com/wp-content/uploads/2022/03/nasi-jamblang-cirebon.webp"
                                className="h-64 w-full object-cover transition-all duration-500 group-hover:scale-110"
                                alt="Wisata Kuliner Cirebon"
                            />

                            <div className="absolute inset-0 bg-black/30 transition-all duration-300 group-hover:bg-black/55" />

                            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
                                <h2 className="translate-y-6 text-3xl font-bold text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                                    Kuliner
                                </h2>
                                <p className="mt-2 text-sm text-white/80 opacity-0 transition-all duration-500 group-hover:opacity-100">
                                    Cita Rasa Khas Cirebon
                                </p>
                            </div>
                        </Link>

                        <Link
                            href="/destinasi"
                            className="group relative overflow-hidden rounded-[14px] transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
                        >
                            <img
                                src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhnzR0JFDmYfWAt2kbRKWG_2O9l-P3HauENm-5psw47vNeyiavvNbJzBZQCQn64Y4SE3isAzhGO1DeUXI9Bv4iX0QoeeYqN0lf92HC3UKElz_ZjDfH_kBIVOtZiR0cDqDVht9dlv_OZnEo/s1600/IMG_20201031_065528.jpg"
                                className="h-64 w-full object-cover transition-all duration-500 group-hover:scale-110"
                                alt="Wisata Religi Cirebon"
                            />

                            <div className="absolute inset-0 bg-black/30 transition-all duration-300 group-hover:bg-black/55" />

                            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
                                <h2 className="translate-y-6 text-3xl font-bold text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                                    Religi
                                </h2>
                                <p className="mt-2 text-sm text-white/80 opacity-0 transition-all duration-500 group-hover:opacity-100">
                                    Wisata Spiritual dan Religi
                                </p>
                            </div>
                        </Link>
                    </div>
                </div>
            </section>

            <section className="py-20">
                <div className="container mx-auto px-8">
                    <h2 className="mb-4 text-center text-3xl font-bold">
                        Cirebon dalam Angka
                    </h2>
                    <p className="mx-auto mb-14 max-w-2xl text-center text-white/80">
                        Fakta menarik tentang Kota Udang yang penuh pesona
                    </p>

                    <div className="grid gap-8 md:grid-cols-4">
                        <div className="rounded-2xl bg-white/10 p-8 text-center backdrop-blur-sm transition-all duration-300 hover:bg-white/15 hover:scale-105">
                            <div className="mb-3 text-5xl font-bold text-yellow-300">5+</div>
                            <p className="text-lg font-semibold">Keraton Bersejarah</p>
                            <p className="mt-2 text-sm text-white/70">Warisan budaya yang masih terjaga</p>
                        </div>

                        <div className="rounded-2xl bg-white/10 p-8 text-center backdrop-blur-sm transition-all duration-300 hover:bg-white/15 hover:scale-105">
                            <div className="mb-3 text-5xl font-bold text-yellow-300">50+</div>
                            <p className="text-lg font-semibold">Kuliner Khas</p>
                            <p className="mt-2 text-sm text-white/70">Dari nasi jamblang hingga empal gentong</p>
                        </div>

                        <div className="rounded-2xl bg-white/10 p-8 text-center backdrop-blur-sm transition-all duration-300 hover:bg-white/15 hover:scale-105">
                            <div className="mb-3 text-5xl font-bold text-yellow-300">600+</div>
                            <p className="text-lg font-semibold">Tahun Sejarah</p>
                            <p className="mt-2 text-sm text-white/70">Kesultanan yang masih eksis hingga kini</p>
                        </div>

                        <div className="rounded-2xl bg-white/10 p-8 text-center backdrop-blur-sm transition-all duration-300 hover:bg-white/15 hover:scale-105">
                            <div className="mb-3 text-5xl font-bold text-yellow-300">3</div>
                            <p className="text-lg font-semibold">Budaya Berpadu</p>
                            <p className="mt-2 text-sm text-white/70">Sunda, Jawa, dan Tionghoa</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-12 md:py-16 lg:py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
                    <h2 className="mb-3 text-center text-2xl sm:text-3xl lg:text-4xl font-bold">
                        Galeri Cirebon
                    </h2>

                    <p className="mx-auto mb-8 sm:mb-10 lg:mb-14 max-w-xl sm:max-w-2xl text-center text-sm sm:text-base text-white/80">
                        Keindahan Cirebon dalam setiap sudutnya
                    </p>

                    <GalleryCarousel />
                </div>
            </section>


            <Footer />
        </main>
    );
}