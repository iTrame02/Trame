import { Resend } from "resend";

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

const month = () => {
  const m = new Date().toLocaleDateString("fr-CH", { month: "long", year: "numeric", timeZone: "Europe/Zurich" });
  return m.charAt(0).toUpperCase() + m.slice(1);
};

/* Avis reçu → e-mail de modération avec un bloc prêt à coller dans lib/reviews.ts */
export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Champ piège invisible : rempli = robot. On fait semblant que tout va bien.
    if (String(body.website || "").trim()) return Response.json({ success: true });

    const name = String(body.name || "").trim().slice(0, 80);
    const business = String(body.business || "").trim().slice(0, 120);
    const email = String(body.email || "").trim().slice(0, 160);
    const text = String(body.text || "").trim().slice(0, 1500);
    const rating = Math.round(Number(body.rating));
    const consent = body.consent === "on" || body.consent === true;

    if (!name || !email || !text || !(rating >= 1 && rating <= 5)) {
      return Response.json({ error: "Merci de remplir la note, ton nom, ton e-mail et ton avis." }, { status: 400 });
    }
    if (!consent) {
      return Response.json({ error: "Merci d'accepter la publication de ton avis." }, { status: 400 });
    }

    if (!process.env.RESEND_API_KEY) {
      console.error("RESEND_API_KEY manquante");
      return Response.json({ error: "Impossible d’envoyer ton avis." }, { status: 500 });
    }
    const resend = new Resend(process.env.RESEND_API_KEY);

    const snippet = `  {
    name: ${JSON.stringify(name)},${business ? `\n    business: ${JSON.stringify(business)},` : ""}
    rating: ${rating},
    text: ${JSON.stringify(text)},
    date: ${JSON.stringify(month())},
  },`;

    const { error } = await resend.emails.send({
      from: "iTrame. <contact@itrame.ch>",
      to: ["contact@itrame.ch"],
      replyTo: email,
      subject: `Nouvel avis ${"★".repeat(rating)} — ${name}`,
      html: `
        <h2>Nouvel avis client à valider</h2>
        <p><strong>Note :</strong> ${"★".repeat(rating)}${"☆".repeat(5 - rating)} (${rating}/5)</p>
        <p><strong>Nom :</strong> ${escapeHtml(name)}</p>
        <p><strong>Activité :</strong> ${escapeHtml(business || "Non renseignée")}</p>
        <p><strong>E-mail :</strong> ${escapeHtml(email)}</p>
        <hr />
        <p>${escapeHtml(text).replaceAll("\n", "<br />")}</p>
        <hr />
        <p>Pour le publier, colle ce bloc en haut de la liste dans <code>lib/reviews.ts</code> :</p>
        <pre style="background:#f4f3f8;padding:12px;white-space:pre-wrap">${escapeHtml(snippet)}</pre>
      `,
    });

    if (error) {
      console.error(error);
      return Response.json({ error: "Impossible d’envoyer ton avis." }, { status: 500 });
    }

    return Response.json({ success: true });
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Une erreur est survenue." }, { status: 500 });
  }
}
