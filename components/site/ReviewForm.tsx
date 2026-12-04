"use client";

import { FormEvent, useState } from "react";
import { Label, Reveal, SplitHeading } from "./motion";

const field =
  "w-full border-0 border-b border-paper/20 bg-transparent px-0 py-3 text-lg text-paper outline-none transition-colors placeholder:text-faint focus:border-violet";

export default function ReviewForm({ index = "03" }: { index?: string }) {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!rating) {
      setStatus("error");
      setError("Choisis une note de 1 à 5 étoiles.");
      return;
    }
    setStatus("sending");
    setError("");
    const data = { ...Object.fromEntries(new FormData(e.currentTarget)), rating };

    try {
      const res = await fetch("/api/avis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result.error || "Une erreur est survenue.");
      setStatus("sent");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Impossible d'envoyer ton avis.");
    }
  }

  const shown = hover || rating;

  return (
    <section id="laisser-un-avis" className="relative mx-auto max-w-[88rem] scroll-mt-24 px-5 pb-24 md:px-10 md:pb-36">
      <div className="grid gap-16 border-t border-line pt-24 md:grid-cols-12 md:gap-10 md:pt-36">
        <div className="md:col-span-4">
          <Label index={index}>Ton avis</Label>
          <SplitHeading
            text="On a travaillé *ensemble ?*"
            className="mt-6 font-display text-[clamp(2rem,4.5vw,4rem)] font-semibold leading-[0.95] tracking-[-0.04em]"
          />
          <Reveal delay={0.15}>
            <p className="mt-8 text-lg leading-relaxed text-muted">
              Raconte en quelques mots comment s&apos;est passé ton projet : l&apos;échange, les délais, le résultat.{" "}
              <span className="text-paper">Chaque avis est relu avant d&apos;être publié.</span>
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="md:col-span-7 md:col-start-6">
          {status === "sent" ? (
            <div role="status" className="border-l-2 border-rose pl-6">
              <p className="font-display text-3xl font-semibold tracking-tight md:text-4xl">Merci pour ton avis !</p>
              <p className="mt-4 text-lg text-muted">Il apparaîtra sur le site dès que je l&apos;aurai relu.</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="grid gap-10 md:grid-cols-2 md:gap-x-10">
              <fieldset className="md:col-span-2">
                <legend className="font-display text-sm text-muted">Ta note *</legend>
                <div className="mt-3 flex gap-2" onMouseLeave={() => setHover(0)}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setRating(n)}
                      onMouseEnter={() => setHover(n)}
                      aria-label={`${n} étoile${n > 1 ? "s" : ""} sur 5`}
                      aria-pressed={rating === n}
                      className="p-1 transition-transform hover:scale-110"
                    >
                      <svg viewBox="0 0 20 20" className={`h-8 w-8 transition-colors ${n <= shown ? "fill-rose" : "fill-paper/15"}`} aria-hidden="true">
                        <path d="M10 1.5l2.6 5.6 6.1.7-4.5 4.2 1.2 6L10 15l-5.4 3 1.2-6L1.3 7.8l6.1-.7z" />
                      </svg>
                    </button>
                  ))}
                </div>
              </fieldset>

              <label className="block">
                <span className="font-display text-sm text-muted">Prénom et nom *</span>
                <input name="name" required maxLength={80} autoComplete="name" className={field} />
              </label>
              <label className="block">
                <span className="font-display text-sm text-muted">E-mail * (jamais publié)</span>
                <input name="email" type="email" required autoComplete="email" inputMode="email" className={field} />
              </label>
              <label className="block md:col-span-2">
                <span className="font-display text-sm text-muted">Activité ou entreprise</span>
                <input name="business" maxLength={120} placeholder="Ex. Boulangerie Dupont, Lausanne" className={field} />
              </label>
              <label className="block md:col-span-2">
                <span className="font-display text-sm text-muted">Ton avis *</span>
                <textarea
                  name="text"
                  required
                  rows={4}
                  maxLength={1500}
                  placeholder="Comment s'est passée la collaboration ?"
                  className={`${field} resize-none`}
                />
              </label>

              {/* Champ piège pour les robots, invisible pour les humains */}
              <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />

              <label className="flex items-start gap-3 text-sm text-muted md:col-span-2">
                <input name="consent" type="checkbox" required className="mt-0.5 h-4 w-4 accent-violet" />
                J&apos;accepte que mon avis, mon nom et mon activité soient publiés sur itrame.ch.
              </label>

              <div className="md:col-span-2">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="group inline-flex items-center justify-between gap-10 bg-violet px-7 py-5 text-lg font-semibold transition-colors hover:bg-paper hover:text-ink disabled:cursor-wait disabled:opacity-60"
                >
                  {status === "sending" ? "Envoi en cours…" : "Envoyer mon avis"}
                  <span className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
                </button>
              </div>

              {status === "error" && (
                <p role="alert" className="border-l-2 border-rose pl-4 text-sm text-rose md:col-span-2">
                  {error}
                </p>
              )}
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
