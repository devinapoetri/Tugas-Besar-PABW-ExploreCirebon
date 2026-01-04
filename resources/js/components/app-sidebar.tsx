  import { NavFooter } from '@/components/nav-footer'
  import { NavMain } from '@/components/nav-main'
  import { NavUser } from '@/components/nav-user'
  import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
  } from '@/components/ui/sidebar'
  import { dashboard, homepage } from '@/routes'
  import { type NavItem } from '@/types'
  import { Link } from '@inertiajs/react'
  import {
    LayoutGrid,
    Home,
    LocateIcon,
    Phone,
    FileTextIcon,
    MessageSquareIcon,
    LocateFixedIcon,
    User2Icon,
  } from 'lucide-react'
  import AppLogo from './app-logo'

  const mainNavItems: NavItem[] = [
    {
      title: 'Home',
      href: homepage(),
      icon: Home,
    },
    {
      title: 'Dashboard',
      href: dashboard(),
      icon: LayoutGrid,
    },
    {
      title: 'Destinasi',
      href: '/admin/destinasipage',
      icon: LocateFixedIcon,
    },
    {
      title: 'Ulasan',
      href: '/admin/ulasanpage',
      icon: MessageSquareIcon,
    },
    {
      title: 'Berita',
      href: '/admin/beritapage',
      icon: FileTextIcon,
    },
    {
      title: 'Pengguna',
      href: '/admin/penggunapage',
      icon: User2Icon,
    },
  ]

  export function AppSidebar() {
    return (
      <Sidebar collapsible="icon" variant="inset">
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton size="lg" asChild>
                <Link href={dashboard()} prefetch>
                  <AppLogo />
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>

        <SidebarContent>
          <NavMain items={mainNavItems} />
        </SidebarContent>

        <SidebarFooter>
          <NavUser />
        </SidebarFooter>
      </Sidebar>
    )
  }
