import Hero from "@/components/site/Hero";
import PageTransition from "@/components/site/PageTransition";
import Process from "@/components/site/Process";
import Reviews from "@/components/site/Reviews";
import { SelectedWork } from "@/components/site/Projects";
import Services from "@/components/site/Services";
import { reviews } from "@/lib/reviews";

/* Accueil : l'essentiel, vite. Le détail vit sur les autres pages. */
export default function Home() {
  return (
    <PageTransition>
      <Hero />
      <SelectedWork />
      <Services />
      <Process />
      {/* Les avis n'apparaissent sur l'accueil qu'une fois le premier publié */}
      {reviews.length > 0 && <Reviews index="04" limit={2} showLink />}
    </PageTransition>
  );
}
