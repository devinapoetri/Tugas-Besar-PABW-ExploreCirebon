import Footer from '@/pages/component/footer';
import Navbar from '@/pages/component/navbar';
import { Head } from '@inertiajs/react';

export default function KebijakanPrivasi() {
    return (
        <>
            <Head title="Kebijakan Privasi - Explore Cirebon" />

            <div
                className="min-h-screen pt-2 bg-[linear-gradient(to_bottom,_#171D47,_#1B2052,_#1E245C,_#2E346B,_#3F457F)] text-white"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
                <Navbar />
                <main
                    className="mx-auto my-10 max-w-5xl px-4 pt-28 text-[#f0f3ff] md:px-6"
                    style={{
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                    }}
                >
                    <div className="rounded-xl border border-white/20 bg-white/10 p-6 text-white shadow-lg backdrop-blur-md md:p-10">
                        <h1 className="mb-6 text-2xl font-semibold md:text-4xl">
                            Kebijakan Privasi
                        </h1>

                        <div className="space-y-5 text-sm leading-relaxed md:text-base">
                            <p>
                                Selamat datang di situs resmi Pemerintah Kota
                                Cirebon. Kami berkomitmen untuk menjaga privasi
                                Anda serta melindungi informasi pribadi yang
                                Anda percayakan kepada kami. Kebijakan privasi
                                ini menjelaskan secara rinci cara kami
                                mengumpulkan, menggunakan, dan melindungi data
                                Anda. Dengan mengakses dan menggunakan layanan
                                kami, Anda dianggap telah menyetujui kebijakan
                                ini.
                            </p>

                            <p>
                                Kami beroperasi sesuai dengan peraturan
                                perundang-undangan yang berlaku di Indonesia,
                                termasuk peraturan tentang informasi elektronik,
                                sistem elektronik, dan perlindungan data
                                pribadi. Kebijakan ini disusun untuk memastikan
                                Anda memahami cara kami mengelola data pribadi
                                Anda secara transparan dan sesuai dengan hukum.
                            </p>

                            <p>
                                Saat menggunakan layanan kami, Anda diwajibkan
                                untuk memberikan informasi yang akurat dan
                                terbaru. Jika terdapat perubahan pada data Anda,
                                harap segera memberi tahu kami. Anda juga
                                memberikan persetujuan kepada kami untuk
                                mengumpulkan, menggunakan, mengungkapkan, dan
                                memproses data pribadi Anda sesuai dengan
                                ketentuan yang dijelaskan dalam kebijakan ini.
                            </p>

                            <p>
                                Kami mengumpulkan data pribadi dari pengguna
                                untuk berbagai keperluan, seperti mengakses
                                layanan tertentu yang memerlukan informasi
                                tersebut. Selain itu, kami mencatat data teknis
                                dari perangkat yang Anda gunakan, seperti alamat
                                IP, jenis perangkat, browser yang digunakan,
                                serta informasi lainnya. Data ini membantu kami
                                meningkatkan pengalaman pengguna secara
                                keseluruhan. Jika Anda masuk menggunakan akun,
                                data yang kami kumpulkan dapat dihubungkan
                                dengan informasi akun Anda.
                            </p>

                            <p>
                                Informasi yang kami kumpulkan digunakan untuk
                                mengelola layanan kami dengan lebih baik,
                                memberikan pengalaman pengguna yang relevan,
                                serta mendukung operasional internal, termasuk
                                analisis data dan pengembangan layanan. Kami
                                juga menerapkan langkah-langkah keamanan teknis
                                dan organisasi untuk melindungi data Anda dari
                                akses yang tidak sah, kehilangan, atau
                                penyalahgunaan.
                            </p>

                            <p>
                                Kebijakan privasi ini dapat diperbarui
                                sewaktu-waktu untuk mencerminkan perubahan pada
                                layanan kami atau mengikuti ketentuan hukum yang
                                berlaku. Oleh karena itu, kami mendorong Anda
                                untuk secara berkala meninjau kebijakan ini.
                                Dengan terus menggunakan layanan kami setelah
                                perubahan diberlakukan, Anda dianggap telah
                                menyetujui pembaruan tersebut.
                            </p>

                            <p>
                                Apabila Anda memiliki pertanyaan atau
                                kekhawatiran terkait kebijakan privasi ini,
                                silakan hubungi kami melalui saluran resmi yang
                                tersedia di situs ini. Kami menghargai
                                kepercayaan Anda dalam menggunakan layanan yang
                                kami sediakan dan berkomitmen untuk menjaga
                                privasi Anda sebaik mungkin.
                            </p>
                        </div>
                    </div>
                </main>
                <Footer />
            </div>
        </>
    );
}
