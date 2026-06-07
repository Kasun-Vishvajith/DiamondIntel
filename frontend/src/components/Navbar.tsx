'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Diamond } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();

  const links = [
    { name: 'Home', href: '/' },
    { name: 'Predict', href: '/predict' },
    { name: 'Learn', href: '/learn' },
    { name: 'Tools', href: '/tools' },
    { name: 'About', href: '/about' },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full glass-card border-b-none border-x-none border-t-none border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex shrink-0 items-center">
            <Link href="/" className="flex items-center gap-2 group">
              <Diamond className="h-8 w-8 text-sky-400 group-hover:text-sky-300 transition-colors" />
              <span className="font-bold text-xl tracking-tight hidden sm:block glow-text">
                Diamond Intel
              </span>
            </Link>
          </div>
          <div className="flex gap-4 sm:gap-8 overflow-x-auto no-scrollbar">
            {links.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-sm sm:text-base font-medium transition-colors ${
                    isActive 
                      ? 'text-sky-400 glow-text' 
                      : 'text-gray-300 hover:text-white'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}
