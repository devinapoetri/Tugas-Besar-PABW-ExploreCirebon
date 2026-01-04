import { Link, router, usePage } from '@inertiajs/react'
import { Menu, X, User, LogOut } from 'lucide-react'
import { useState } from 'react'

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

import { Avatar, AvatarFallback } from '@/components/ui/avatar'

type PageProps = {
  auth?: {
    user: {
      name: string
      role?: string
    } | null
  }
}

export default function Navbar() {
  const { props, url } = usePage<PageProps>()
  const { auth } = props
  const [open, setOpen] = useState(false)

  const isActive = (path: string) => {
    if (path === '/homepage') return url === '/' || url === '/homepage'
    return url === path || url.startsWith(path + '/')
  }

  const linkClass = (path: string) =>
    isActive(path)
      ? 'text-blue-300 font-semibold'
      : 'text-white hover:text-blue-300'

  const handleLogout = () => {
    router.post('/logout')
  }

  return (
    <header
      className="fixed top-0 z-[999999999] w-full backdrop-blur-md bg-transparent"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        <Link href="/homepage" className="flex items-center gap-2">
          <img src="/images/logo.svg" alt="Explore Cirebon" className="h-10" />
        </Link>


        <nav className="hidden md:flex items-center gap-8 font-medium">
          <Link href="/homepage" className={linkClass('/homepage')}>
            Beranda
          </Link>

          <Link href="/destinasi" className={linkClass('/destinasi')}>
            Destinasi
          </Link>

          <Link
            href="/kebijakan-privasi"
            className={linkClass('/kebijakan-privasi')}
          >
            Kebijakan Privasi
          </Link>

          {auth?.user ? (
            <DropdownMenu modal={false}>
              <DropdownMenuTrigger asChild>
                <button className="ml-4">
                  <Avatar className="h-9 w-9 cursor-pointer">
                    <AvatarFallback className="bg-blue-500 text-white font-semibold">
                      {auth.user.name.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                </button>
              </DropdownMenuTrigger>

              <DropdownMenuContent
                align="end"
                className="z-[9999999999] w-44 rounded-xl bg-white/20 backdrop-blur-md border border-white/20 text-white"
              >
                <DropdownMenuItem asChild>
                  <Link
                    href="/settings/profile"
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <User size={16} /> Profile
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuItem
                  onClick={handleLogout}
                  className="flex items-center gap-2 cursor-pointer text-red-400 focus:text-red-400"
                >
                  <LogOut size={16} /> Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Link
              href="/login"
              className="ml-4 rounded-full bg-white/15 px-4 py-1.5 text-sm
                         backdrop-blur-sm
                         hover:bg-white hover:text-[#212859]
                         transition-all duration-200"
            >
              Login
            </Link>
          )}
        </nav>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-white/20 bg-[#212859]">
          <nav className="flex flex-col gap-4 px-6 py-6 font-medium">
            <Link
              href="/homepage"
              onClick={() => setOpen(false)}
              className={linkClass('/homepage')}
            >
              Beranda
            </Link>

            <Link
              href="/destinasi"
              onClick={() => setOpen(false)}
              className={linkClass('/destinasi')}
            >
              Destinasi
            </Link>

            <Link
              href="/kebijakan-privasi"
              onClick={() => setOpen(false)}
              className={linkClass('/kebijakan-privasi')}
            >
              Kebijakan Privasi
            </Link>

            {auth?.user && (
              <>
                <Link
                  href="/settings/profile"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 text-white/80"
                >
                  <User size={16} /> Profile
                </Link>

                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-red-400"
                >
                  <LogOut size={16} /> Logout
                </button>
              </>
            )}
          </nav>
        </div>
      )}
    </header>
  )
}
