import { useState, useEffect } from 'react';

interface GalleryImage {
  src: string;
  title: string;
  description: string;
}

export default function GalleryCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [slidesPerView, setSlidesPerView] = useState(3);

  const galleryImages: GalleryImage[] = [
    {
      src: "https://ik.imagekit.io/tvlk/blog/2024/09/shutterstock_2477474023.jpg",
      title: "Keraton Kasepuhan",
      description: "Warisan Kesultanan yang Megah",
    },
    {
      src: "https://indonesiakaya.com/wp-content/uploads/2020/10/3__Beberapa_Gua_Sunyaragi_saling_terhubung_dengan_gua_yang_satu_dan_gua_lainnya.jpg",
      title: "Gua Sunyaragi",
      description: "Taman Istana yang Misterius",
    },
    {
      src: "https://1001indonesia.net/asset/2017/07/Masjid-Agung-Sang-Cipta-Rasa.jpg",
      title: "Masjid Sang Cipta Rasa",
      description: "Arsitektur Islam yang Indah",
    },
    {
      src: "https://i2.wp.com/4.bp.blogspot.com/-LYBGbusdrmw/WqXKKPfssPI/AAAAAAAA2sY/JSWTOQUGbKIRuOxLOYj8KqK0U2lhZY2KACEwYBhgL/s1600/batik%2Btrusmi.jpg?ssl=1",
      title: "Kawasan Batik Trusmi",
      description: "Pusat Kerajinan Batik Cirebon",
    },
    {
      src: "https://cdn.rri.co.id/berita/24/images/1682341680099-20230424_085814/1682341680099-20230424_085814.jpg",
      title: "Pantai Kejawanan",
      description: "Sunset di Pesisir Cirebon",
    },
  ];

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setSlidesPerView(1);
      } else if (window.innerWidth < 1024) {
        setSlidesPerView(2);
      } else {
        setSlidesPerView(3);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxSlide = Math.max(galleryImages.length - slidesPerView, 0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev >= maxSlide ? 0 : prev + 1));
    }, 4000);

    return () => clearInterval(timer);
  }, [maxSlide]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev >= maxSlide ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev <= 0 ? maxSlide : prev - 1));
  };

  return (
    <div className="relative mx-auto max-w-7xl">
      <div className="w-full overflow-hidden">
        <div
          className="flex gap-6 transition-transform duration-500 ease-out"
          style={{
            transform: `translateX(-${currentSlide * (100 / slidesPerView)}%)`,
          }}
        >
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="flex-shrink-0 group cursor-pointer"
              style={{
                width: `calc(${100 / slidesPerView}% - ${((slidesPerView - 1) * 24) / slidesPerView}px)`,
              }}
            >
              <div className="relative h-72 sm:h-80 overflow-hidden rounded-2xl">
                <img
                  src={image.src}
                  alt={image.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />

                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-2 group-hover:translate-y-0 transition-transform">
                  <h3 className="mb-1 text-lg sm:text-xl font-bold">
                    {image.title}
                  </h3>
                  <p className="text-sm text-white/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {image.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={prevSlide}
        disabled={currentSlide === 0}
        className={`hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 rounded-full bg-white/20 p-3 backdrop-blur-sm transition-all hover:bg-white/30 ${currentSlide === 0 ? 'opacity-50 cursor-not-allowed' : ''
          }`}
      >
        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        onClick={nextSlide}
        disabled={currentSlide >= maxSlide}
        className={`hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 rounded-full bg-white/20 p-3 backdrop-blur-sm transition-all hover:bg-white/30 ${currentSlide >= maxSlide ? 'opacity-50 cursor-not-allowed' : ''
          }`}
      >
        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      <div className="mt-8 flex items-center justify-center gap-3">
        <div className="text-sm text-white/70">
          {currentSlide + 1} / {maxSlide + 1}
        </div>
        <div className="h-1 w-48 overflow-hidden rounded-full bg-white/20">
          <div
            className="h-full rounded-full bg-white/80 transition-all duration-500"
            style={{
              width: `${((currentSlide + 1) / (maxSlide + 1)) * 100}%`,
            }}
          />
        </div>
      </div>
    </div>
  );
}
