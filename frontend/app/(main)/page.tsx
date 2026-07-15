import { HeroSection } from '@/components/layout/hero-section';
import { ScrollToTop } from '@/components/common/scroll-to-top';

export default function HomePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <HeroSection />
      <section className="py-12">
        <h2 className="text-3xl font-bold mb-8">Modèles populaires</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
            <div
              key={item}
              className="border rounded-lg p-4 hover:shadow-md transition-shadow"
            >
              <div className="aspect-square bg-muted rounded-md mb-4" />
              <h3 className="font-semibold">Modèle 3D #{item}</h3>
              <p className="text-sm text-muted-foreground">Description du modèle</p>
              <button className="mt-2 btn btn-primary w-full">Voir plus</button>
            </div>
          ))}
        </div>
      </section>
      <ScrollToTop />
    </div>
  );
}
