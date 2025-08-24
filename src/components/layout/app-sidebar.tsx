'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  BarChart3,
  type LucideIcon,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import Image from 'next/image';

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
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="https://firebasestudio.googleapis.com/v0/client-provided-images/user/e913a8b4-0b73-455b-8048-9bf8247c3e55.png"
              alt="CINEC Campus Logo"
              width={160}
              height={40}
              className="hidden lg:block"
            />
            <Image
              src="https://firebasestudio.googleapis.com/v0/client-provided-images/user/32681504-2f22-4a7a-8555-d3d63d6b046a.png"
              alt="CINEC Campus Logo"
              width={40}
              height={40}
              className="block lg:hidden"
            />
          </Link>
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
