'use client';

import { useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

export function SEO() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    const url = pathname + searchParams.toString();
    // Vous pouvez ajouter ici des outils d'analytics ou de suivi
  }, [pathname, searchParams]);

  return null;
}
