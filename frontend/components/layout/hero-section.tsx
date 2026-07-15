import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function HeroSection() {
  return (
    <section className="relative py-20 text-center bg-gradient-to-b from-background to-muted/50 rounded-lg mb-12">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Créez, partagez et vendez vos modèles 3D
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
          Une plateforme dédiée aux créateurs et passionnés de modélisation 3D.
          Trouvez l'inspiration, partagez vos créations et monétisez votre talent.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg">
            <Link href="/shop">Explorer la boutique</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/upload">Upload un modèle</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
