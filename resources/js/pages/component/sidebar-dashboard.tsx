import { Link, router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { 
  LayoutGrid, 
  LocateFixedIcon, 
  MessageSquareIcon, 
  FileTextIcon, 
  User2Icon, 
  ChevronDown 
} from 'lucide-react';
import AppLogo from '../../components/app-logo';

type NavItem = {
  title: string;
  href: string;
  icon: React.ElementType;
};

const navItems: NavItem[] = [
  { title: 'Dashboard', href: '/dashboard', icon: LayoutGrid },
  { title: 'Destinasi', href: '/admin/destinasipage', icon: LocateFixedIcon },
  { title: 'Ulasan', href: '/admin/ulasanpage', icon: MessageSquareIcon },
  { title: 'Pengguna', href: '/admin/penggunapage', icon: User2Icon },
];  

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const { auth } = usePage().props as any;

  const url = typeof window !== 'undefined' ? window.location.pathname : '/';
  
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const userName = auth?.user?.name ?? 'User';

  const handleLogout = () => {
    router.post('/logout');
  };

  return (
    <div
      className={`h-screen text-white flex flex-col transition-width duration-300 ${
        collapsed ? 'w-20' : 'w-64'
      }`}
      style={{
        background: 'linear-gradient(to bottom, #171D47, #1B2052, #1E245C, #2E346B, #3F457F)',
      }}
    >
      <div className="flex items-center justify-between p-4 border-b border-white/20">
        {!collapsed && <AppLogo />}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-2 rounded hover:bg-white/10 transition-colors"
        >
          {collapsed ? '➡' : '⬅'}
        </button>
      </div>

      <nav className="flex-1 flex flex-col mt-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = url.startsWith(item.href); 
          return (
            <Link
              key={item.title}
              href={item.href}
              className={`flex items-center gap-3 p-3 m-1 rounded transition-colors
                ${isActive ? 'bg-white/30 font-semibold' : 'hover:bg-white/10'}`}
            >
              <Icon size={20} />
              {!collapsed && <span>{item.title}</span>}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/20 relative">
        {!collapsed ? (
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center justify-between w-full p-2 rounded hover:bg-white/10 transition-colors"
            >
              <div className="flex items-center gap-2">
                <User2Icon size={20} />
                <span>{userName}</span>
              </div>
              <ChevronDown
                size={16}
                className={`${dropdownOpen ? 'rotate-180' : ''} transition-transform`}
              />
            </button>

            {dropdownOpen && (
              <div className="absolute bottom-full left-0 mb-2 w-40 bg-[#1B2052] border border-white/20 rounded shadow-lg z-50">
                <Link
                  href="/settings/profile"
                  className="block px-4 py-2 hover:bg-white/10 transition-colors"
                >
                  Profile
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 hover:bg-white/10 transition-colors"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center relative">
            <button onClick={() => setDropdownOpen(!dropdownOpen)}>👤</button>
            {dropdownOpen && (
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-32 bg-[#1B2052] border border-white/20 rounded shadow-lg z-50">
                <Link
                  href="/admin/profile"
                  className="block px-4 py-2 hover:bg-white/10 transition-colors"
                >
                  Profile
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 hover:bg-white/10 transition-colors"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
