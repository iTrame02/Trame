import type { Metadata } from "next";
import PageTransition from "@/components/site/PageTransition";
import ReviewForm from "@/components/site/ReviewForm";
import Reviews from "@/components/site/Reviews";

export const metadata: Metadata = {
  title: "Avis clients",
  description:
    "Ce que les clients d'iTrame. disent de leur site et de la collaboration. Tu as travaillé avec moi ? Laisse ton avis.",
  alternates: { canonical: "/avis" },
};

export default function AvisPage() {
  return (
    <PageTransition>
      <div className="pt-12 md:pt-20">
        <Reviews index="01" headingAs="h1" />
      </div>
      <ReviewForm index="02" />
    </PageTransition>
  );
}
