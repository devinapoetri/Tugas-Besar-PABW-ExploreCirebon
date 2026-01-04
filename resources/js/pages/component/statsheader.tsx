function StatsHeader() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {statsData.map((stat, index) => (
                <div
                    key={index}
                    className="relative overflow-hidden rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-5 shadow-lg hover:scale-105 transition-transform duration-300"
                >
                    <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${stat.color} opacity-20 rounded-full -mr-12 -mt-12`} />
                    <div className="relative">
                        <div className="flex items-center justify-between mb-3">
                            <div className="text-3xl">{stat.icon}</div>
                            <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-green-500/20 text-green-300">
                                {stat.change}
                            </span>
                        </div>
                        <h3 className="text-white/70 text-xs mb-2">{stat.title}</h3>
                        <p className="text-2xl font-bold text-white">{stat.value}</p>
                    </div>
                </div>
            ))}
        </div>
    );
}