'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/common/logo';
import { CartSidebar } from '@/components/shop/cart-sidebar';
import { useCart } from '@/context/cart-context';

export function Header() {
  const { cart } = useCart();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2">
              <Logo />
              <span className="font-bold">CreaMod3D</span>
            </Link>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-sm font-medium hover:text-primary">
              Accueil
            </Link>
            <Link href="/shop" className="text-sm font-medium hover:text-primary">
              Boutique
            </Link>
            <Link href="/about" className="text-sm font-medium hover:text-primary">
              À propos
            </Link>
          </nav>
          <div className="flex items-center gap-4">
            <CartSidebar />
            <Button asChild variant="ghost" size="icon">
              <Link href="/auth">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
