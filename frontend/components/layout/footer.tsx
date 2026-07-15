import Link from 'next/link';
import { Logo } from '@/components/common/logo';

export function Footer() {
  return (
    <footer className="border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Logo />
              <span className="font-bold text-lg">CreaMod3D</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Une plateforme pour créer, partager et vendre des modèles 3D.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Liens rapides</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sm hover:text-primary">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/shop" className="text-sm hover:text-primary">
                  Boutique
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm hover:text-primary">
                  À propos
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Légal</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/privacy" className="text-sm hover:text-primary">
                  Politique de confidentialité
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-sm hover:text-primary">
                  Conditions d'utilisation
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} CreaMod3D. Tous droits réservés.
          </p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link href="#" className="text-sm hover:text-primary">
              GitHub
            </Link>
            <Link href="#" className="text-sm hover:text-primary">
              Twitter
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
