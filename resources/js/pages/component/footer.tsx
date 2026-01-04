import {
    Instagram,
    Youtube,
    Facebook,
    Twitter,
} from 'lucide-react';

export default function Footer() {
    return (
        <footer className="relative w-full bg-[#171D47] text-white pt-10 pb-2">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-400/40 via-indigo-400/40 to-purple-400/40" />

            <div className="flex flex-wrap justify-between items-start w-full px-10 gap-20">

                <div className="flex-1 min-w-[250px]">
                    <img
                        src="/images/logo.svg"
                        alt="Explore Cirebon"
                        className="h-12 mb-4"
                    />
                    <h4 className="mb-3 font-semibold text-lg flex items-center gap-2">
                        📍 Lokasi
                    </h4>
                    <p className="text-sm leading-relaxed text-white/80">
                        Jl. Brigjen Darsono No.5,<br />
                        Bypass, Kedawung,<br />
                        Kota Cirebon,<br />
                        Jawa Barat 45153, Indonesia
                    </p>
                </div>

                <div className="flex-1 min-w-[250px]">
                    <h4 className="mb-4 font-semibold text-lg flex items-center gap-2">
                        🔗 Media Sosial
                    </h4>
                    <div className="flex space-x-6">
                        <a
                            href="https://www.instagram.com/disbudparkotacirebon/"
                            target="_blank"
                            className="hover:scale-110 hover:text-pink-400 transition-all duration-300"
                        >
                            <Instagram className="h-7 w-7" />
                        </a>
                        <a
                            href="https://www.youtube.com/channel/UCrQu6gxb9zVqDRUCTFzCS-w"
                            target="_blank"
                            className="hover:scale-110 hover:text-red-400 transition-all duration-300"
                        >
                            <Youtube className="h-7 w-7" />
                        </a>
                        <a
                            href="https://www.facebook.com/disporbudpar.disporbudpar"
                            target="_blank"
                            className="hover:scale-110 hover:text-blue-400 transition-all duration-300"
                        >
                            <Facebook className="h-7 w-7" />
                        </a>
                        <a
                            href="https://x.com/@disbudpar_crb"
                            target="_blank"
                            className="hover:scale-110 hover:text-sky-400 transition-all duration-300"
                        >
                            <Twitter className="h-7 w-7" />
                        </a>
                    </div>
                </div>

                <div className="flex-1 min-w-[250px]">
                    <h4 className="mb-4 font-semibold text-lg">👥 Team</h4>
                    <ul className="text-sm space-y-2 text-white/85">
                        {[
                            { name: 'Devina Budianti Poetri', ig: 'devinapoetri' },
                            { name: 'Lydia Marla Tadung', ig: 'lydiamrla' },
                            { name: 'Vayola Aura Mecca', ig: 'vayolauraa' },
                            { name: 'Aprila Cahya Nabila', ig: 'aprilaa04_' },
                        ].map((member) => (
                            <li key={member.ig}>
                                <a
                                    href={`https://www.instagram.com/${member.ig}/`}
                                    target="_blank"
                                    className="relative inline-block hover:text-blue-300 transition after:absolute after:left-0 after:-bottom-0.5 after:h-[1px] after:w-0 after:bg-blue-300 after:transition-all after:duration-300 hover:after:w-full"
                                >
                                    {member.name}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <div className="mt-10 border-t border-white/20 pt-4 text-center text-xs text-white/70">
                Hak Cipta © 2025 Explore Cirebon
            </div>
        </footer>
    );
}
