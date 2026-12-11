import Link from "next/link";
import { averageRating, reviews } from "@/lib/reviews";
import { Label, Reveal, SplitHeading } from "./motion";
import Stars from "./Stars";

/* Liste des avis. `limit` + `showLink` pour la version courte de l'accueil. */
export default function Reviews({
  index = "02",
  limit,
  showLink = false,
  headingAs = "h2",
}: {
  index?: string;
  limit?: number;
  showLink?: boolean;
  headingAs?: "h1" | "h2";
}) {
  const list = limit ? reviews.slice(0, limit) : reviews;
  const avg = averageRating();

  return (
    <section id="avis" className="relative mx-auto max-w-[88rem] px-5 py-24 md:px-10 md:py-36">
      <Label index={index}>Avis clients</Label>
      <div className="mt-6 grid gap-8 md:grid-cols-12 md:items-end">
        <SplitHeading
          as={headingAs}
          text="Ce qu'ils en *disent.*"
          className="font-display text-[clamp(2rem,6vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.04em] md:col-span-8"
        />
        {reviews.length > 0 && (
          <Reveal delay={0.2} className="md:col-span-4 md:text-right">
            <p className="font-display text-5xl font-semibold tracking-tight">
              {avg.toFixed(1).replace(".", ",")}
              <span className="text-2xl text-faint"> / 5</span>
            </p>
            <Stars rating={avg} className="mt-2" />
            <p className="mt-1 text-sm text-muted">
              {reviews.length} avis {reviews.length > 1 ? "vérifiés" : "vérifié"}
            </p>
          </Reveal>
        )}
      </div>

      {list.length > 0 ? (
        <ul className="mt-16 grid gap-px border border-line bg-line md:mt-24 md:grid-cols-2">
          {list.map((r, i) => (
            <Reveal as="li" key={`${r.name}-${i}`} delay={(i % 2) * 0.08} className="flex flex-col bg-ink p-7 md:p-10 md:odd:last:col-span-2">
              <Stars rating={r.rating} />
              <blockquote className="mt-6 flex-1 text-lg leading-relaxed md:text-xl">« {r.text} »</blockquote>
              <footer className="mt-8 border-t border-line pt-5">
                <p className="font-display font-semibold">{r.name}</p>
                <p className="mt-0.5 text-sm text-muted">
                  {[r.business, r.date].filter(Boolean).join(" · ")}
                </p>
                {r.url && (
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noopener"
                    aria-label={`Voir le site de ${r.name} (nouvel onglet)`}
                    className="group mt-3 inline-flex items-center gap-1.5 text-sm underline decoration-paper/20 underline-offset-4 transition hover:decoration-rose"
                  >
                    {r.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
                    <span className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
                  </a>
                )}
              </footer>
            </Reveal>
          ))}
        </ul>
      ) : (
        <Reveal className="mt-16 border-t border-line pt-8 md:mt-24">
          <p className="max-w-xl text-lg text-muted">
            Les premiers avis arrivent. Tu as travaillé avec moi ?{" "}
            <span className="text-paper">Ton retour aidera les prochains à se lancer.</span>
          </p>
        </Reveal>
      )}

      {showLink && (
        <Reveal className="mt-10">
          <Link
            href="/avis"
            className="group inline-flex items-center gap-2 text-lg underline decoration-paper/20 underline-offset-4 transition hover:decoration-rose"
          >
            {reviews.length > (limit ?? 0) ? "Voir tous les avis" : "Laisser un avis"}
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
        </Reveal>
      )}
    </section>
  );
}
