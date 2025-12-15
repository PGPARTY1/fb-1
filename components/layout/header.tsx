// Header is a client component to handle active nav state.
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const navItems = [
  { name: 'Home', href: '/' },
  { name: 'Virelia', href: '/virelia' },
  { name: 'Studio', href: '/studio' },
  { name: 'Careers', href: '/careers' },
  { name: 'Contact', href: '/contact' },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-slate-950/60 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="font-semibold tracking-tight text-white">
          Pookie Studios
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-200 sm:flex">
          {navItems.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== '/' && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'transition hover:text-white',
                  active ? 'text-white' : 'text-slate-300'
                )}
              >
                {item.name}
              </Link>
            );
          })}
          <Button asChild size="sm" className="ml-2" variant="secondary">
            <Link href="/contact">Get in touch</Link>
          </Button>
        </nav>

        <div className="flex items-center gap-3 sm:hidden">
          <Button asChild size="sm" variant="secondary">
            <Link href="/contact">Contact</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}

