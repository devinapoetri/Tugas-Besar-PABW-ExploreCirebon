    export const statsData = [
        { 
            title: 'Total Destinasi', 
            value: '127', 
            change: '+12%',
            icon: '🏛️',
            color: 'from-blue-500 to-cyan-500'
        },
        { 
            title: 'Total Ulasan', 
            value: '2,453', 
            change: '+23%',
            icon: '⭐',
            color: 'from-purple-500 to-pink-500'
        },
        { 
            title: 'Pengunjung', 
            value: '15,382', 
            change: '+8%',
            icon: '👥',
            color: 'from-green-500 to-emerald-500'
        },
        { 
            title: 'Rating', 
            value: '4.7', 
            change: '+0.3',
            icon: '💯',
            color: 'from-yellow-500 to-orange-500'
        },
    ];

    // Data untuk Chart Kunjungan
    export const visitChartData = [
        { month: 'Jan', kunjungan: 4200, target: 4000 },
        { month: 'Feb', kunjungan: 5100, target: 4500 },
        { month: 'Mar', kunjungan: 6300, target: 5000 },
        { month: 'Apr', kunjungan: 5800, target: 5500 },
        { month: 'Mei', kunjungan: 7200, target: 6000 },
        { month: 'Jun', kunjungan: 8100, target: 6500 },
    ];

    // Data untuk Chart Kategori
    export const categoryChartData = [
        { name: 'Budaya', value: 45, color: '#3B82F6' },
        { name: 'Kuliner', value: 35, color: '#8B5CF6' },
        { name: 'Religi', value: 20, color: '#10B981' },
    ];

    // Data untuk Chart Rating
    export const ratingChartData = [
        { bulan: 'Jan', rating: 4.3 },
        { bulan: 'Feb', rating: 4.4 },
        { bulan: 'Mar', rating: 4.5 },
        { bulan: 'Apr', rating: 4.6 },
        { bulan: 'Mei', rating: 4.5 },
        { bulan: 'Jun', rating: 4.7 },
    ];

    // Data untuk Tabel Destinasi
    export const destinasiData = [
        { id: 1, name: 'Keraton Kasepuhan', category: 'Budaya', location: 'Lemahwungkuk', rating: 4.8, visitors: 2500, status: 'Active', description: 'Istana kesultanan Cirebon yang megah' },
        { id: 2, name: 'Nasi Jamblang Mang Dul', category: 'Kuliner', location: 'Kejaksan', rating: 4.7, visitors: 1800, status: 'Active', description: 'Kuliner legendaris khas Cirebon' },
        { id: 3, name: 'Masjid Agung Sang Cipta Rasa', category: 'Religi', location: 'Lemahwungkuk', rating: 4.9, visitors: 3200, status: 'Active', description: 'Masjid bersejarah' },
        { id: 4, name: 'Gua Sunyaragi', category: 'Budaya', location: 'Kesambi', rating: 4.6, visitors: 1500, status: 'Active', description: 'Taman air istana' },
        { id: 5, name: 'Empal Gentong H. Apud', category: 'Kuliner', location: 'Pekalipan', rating: 4.8, visitors: 2100, status: 'Active', description: 'Kuliner khas Cirebon' },
    ];

    // Data untuk Tabel Ulasan
    export const ulasanData = [
        { id: 1, user: 'Anita Sari', email: 'anita@email.com', destination: 'Keraton Kasepuhan', rating: 5, comment: 'Tempat yang sangat bersejarah!', date: '2024-12-20', status: 'Approved' },
        { id: 2, user: 'Budi Prasetyo', email: 'budi@email.com', destination: 'Nasi Jamblang Mang Dul', rating: 4, comment: 'Enak banget!', date: '2024-12-19', status: 'Approved' },
        { id: 3, user: 'Dina Rahmawati', email: 'dina@email.com', destination: 'Gua Sunyaragi', rating: 5, comment: 'Anak-anak suka banget!', date: '2024-12-18', status: 'Pending' },
    ];

    // Data untuk Tabel Berita
    export const beritaData = [
        { id: 1, title: 'Festival Batik Trusmi 2024 Akan Segera Digelar', author: 'Admin', category: 'Event', date: '2024-12-25', views: 1250, status: 'Published' },
        { id: 2, title: 'Keraton Kasepuhan Raih Penghargaan Heritage Award', author: 'Admin', category: 'Berita', date: '2024-12-23', views: 2100, status: 'Published' },
        { id: 3, title: 'Kuliner Cirebon Masuk 10 Besar', author: 'Admin', category: 'Berita', date: '2024-12-20', views: 1800, status: 'Draft' },
    ];

    // Data untuk Tabel Pengguna
    export const penggunaData = [
        { id: 1, name: 'Anita Sari', email: 'anita@email.com', role: 'User', reviews: 15, joined: '2024-01-15', status: 'Active' },
        { id: 2, name: 'Budi Prasetyo', email: 'budi@email.com', role: 'User', reviews: 23, joined: '2024-02-20', status: 'Active' },
        { id: 3, name: 'Admin User', email: 'admin@email.com', role: 'Admin', reviews: 0, joined: '2024-01-01', status: 'Active' },
    ];