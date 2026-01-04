import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer} from 'recharts';
import StatsHeader from './admin/statsheader';
import Sidebar from '@/pages/component/sidebar-dashboard';
import { categoryChartData, ratingChartData, visitChartData } from './data/dashboardDummy';


interface Statistics {
  stats: {
    destinasiCount: number;
    ulasanCount: number;
    ratingAvg: string;
    userCount: number;

  }
    categoryChartData: Array<{ name: string; value: number; color: string }>;
    ratingChartData: Array<{ bulan: string; rating: number }>;
}


export default function AdminDashboard(props: Statistics) {
    const { stats, categoryChartData, ratingChartData } = props;
const statsArray = [
  { title: 'Destinasi', value: stats.destinasiCount, icon: '🏞️', color: 'from-blue-500 to-blue-700' },
  { title: 'Ulasan', value: stats.ulasanCount, icon: '📝', color: 'from-purple-500 to-purple-700' },
  { title: 'Rating', value: parseFloat(stats.ratingAvg), icon: '⭐', color: 'from-yellow-400 to-yellow-600' },
  { title: 'Pengguna', value: stats.userCount, icon: '👤', color: 'from-green-500 to-green-700' },
];

  return (
    <div className="flex h-screen bg-[#0F123D] text-white" >
      <Sidebar />
      <main className="flex-1 overflow-y-auto p-6 flex flex-col space-y-6"
      style={{ background: 'linear-gradient(to bottom, #171D47, #1B2052, #1E245C, #2E346B, #3F457F)' }}
      >
        <StatsHeader stats={statsArray} />

        <div>
          <h1 className="text-2xl font-bold mb-2">Dashboard Overview</h1>
          <p className="text-white/70
          ">Statistik dan visualisasi data pariwisata Cirebon</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2"> 
          <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-6 shadow-lg">
            <h2 className="text-xl font-semibold mb-4">Distribusi Kategori</h2>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={categoryChartData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`}
                  outerRadius={80}
                  dataKey="value"
                >
                  {categoryChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(30, 36, 92, 0.9)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    borderRadius: '8px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-6 shadow-lg">
          <h2 className="text-xl font-semibold mb-4">Trend Rating Bulanan</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={ratingChartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="bulan" stroke="rgba(255,255,255,0.5)" />
              <YAxis domain={[0, 5]} stroke="rgba(255,255,255,0.5)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(30, 36, 92, 0.9)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '8px',
                }}
              />
              <Bar dataKey="rating" fill="#FFD700" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        </div>
      </main>
    </div>
  );
}
