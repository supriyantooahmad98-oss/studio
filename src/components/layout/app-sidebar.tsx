'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  BarChart3,
  Users,
  type LucideIcon,
  LogOut,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import Image from 'next/image';
import { useAuth } from '@/context/auth-context';
import { Button } from '../ui/button';
import { storeKeepers } from '@/lib/mock-data';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['admin', 'storekeeper'] },
  { href: '/inventory', label: 'Inventory', icon: Package, roles: ['admin', 'storekeeper'] },
  { href: '/checkout', label: 'Checkout', icon: ShoppingCart, roles: ['admin', 'storekeeper'] },
  { href: '/reports', label: 'Reports', icon: BarChart3, roles: ['admin', 'storekeeper'] },
  { href: '/users', label: 'Users', icon: Users, roles: ['admin'] },
];

function NavLink({
  href,
  icon: Icon,
  label,
}: {
  href: string;
  icon: LucideIcon;
  label: string;
}) {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Link
          href={href}
          className={cn(
            'flex items-center justify-center rounded-lg p-3 text-primary/70 transition-colors hover:bg-primary/10 hover:text-primary',
            'lg:w-full lg:justify-start lg:gap-3',
            isActive && 'bg-primary/10 font-semibold text-primary'
          )}
        >
          <Icon className="h-6 w-6 shrink-0" />
          <span className="hidden lg:block">{label}</span>
        </Link>
      </TooltipTrigger>
      <TooltipContent side="right" className="lg:hidden">
        <p>{label}</p>
      </TooltipContent>
    </Tooltip>
  );
}

export default function AppSidebar() {
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    router.push('/login');
  };
  
  const currentUser = storeKeepers.find(keeper => keeper.email === user?.email);
  const userRole = currentUser?.role || 'storekeeper';


  return (
    <TooltipProvider delayDuration={0}>
      <aside className="sticky top-0 flex h-screen w-16 flex-col items-center gap-4 border-r bg-card p-2 transition-[width] duration-300 lg:w-60 lg:items-stretch">
        <div className="flex items-center gap-2 px-1 py-2 lg:px-2">
          <Link href="/dashboard" className="flex items-center gap-2">
            <Image
              src="https://firebasestudio.googleapis.com/v0/client-provided-images/user/e913a8b4-0b73-455b-8048-9bf8247c3e55.png"
              alt="CINEC Campus Logo"
              width={40}
              height={40}
            />
            <span className="hidden font-bold text-primary lg:block">
              CINEC Aviation Stores
            </span>
          </Link>
        </div>
        <nav className="flex flex-1 flex-col gap-2">
          {navItems.filter(item => item.roles.includes(userRole)).map((item) => (
            <NavLink key={item.href} {...item} />
          ))}
        </nav>
        <div className="flex flex-col gap-2">
           <div className="hidden lg:block p-2 border-t">
              <p className="text-sm font-medium text-primary truncate">{user?.email}</p>
              <p className="text-xs text-muted-foreground capitalize">{userRole}</p>
           </div>
           <Button onClick={handleLogout} variant="ghost" className="w-full justify-center lg:justify-start">
              <LogOut className="h-6 w-6 shrink-0 lg:mr-3" />
              <span className="hidden lg:block">Logout</span>
           </Button>
        </div>
      </aside>
    </TooltipProvider>
  );
}
