'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  BarChart3,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

const navItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/inventory', label: 'Inventory', icon: Package },
  { href: '/checkout', label: 'Checkout', icon: ShoppingCart },
  { href: '/reports', label: 'Reports', icon: BarChart3 },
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
  return (
    <TooltipProvider delayDuration={0}>
      <aside className="sticky top-0 flex h-screen w-16 flex-col items-center gap-4 border-r bg-card p-2 transition-[width] duration-300 lg:w-60 lg:items-stretch">
        <div className="flex items-center gap-2 px-1 py-2 lg:px-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Wrench className="h-6 w-6" />
          </div>
          <h1 className="hidden text-2xl font-bold text-primary font-headline lg:block">
            CINEC Aviation Stores
          </h1>
        </div>
        <nav className="flex flex-1 flex-col gap-2">
          {navItems.map((item) => (
            <NavLink key={item.href} {...item} />
          ))}
        </nav>
      </aside>
    </TooltipProvider>
  );
}
