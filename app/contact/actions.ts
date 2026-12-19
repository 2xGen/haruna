"use server";

import { getSupabaseServer } from "@/lib/supabase/server";
import { sendAdminNotificationEmail } from "@/lib/resend/notify";

function isSpamSubmission(formData: FormData): boolean {
  const website = (formData.get("website") as string)?.trim() || "";
  const newsletterHp = (formData.get("nb_hp") as string)?.trim() || "";
  return website.length > 0 || newsletterHp.length > 0;
}

function isValidMathCheck(formData: FormData): boolean {
  const raw = (formData.get("spam_check") as string) || "";
  const answer = raw.trim().replace(/\s+/g, "");
  return answer === "7";
}

export async function submitAfspraakForm(
  _prev: { success: boolean; error?: string },
  formData: FormData
): Promise<{ success: boolean; error?: string }> {
  if (isSpamSubmission(formData)) {
    // Pretend success so bots do not learn the filter behavior.
    return { success: true };
  }

  if (!isValidMathCheck(formData)) {
    return { success: false, error: "Controle mislukt. Beantwoord de som 3 + 4." };
  }

  const naam = (formData.get("naam") as string)?.trim() || "";
  const email = (formData.get("email") as string)?.trim() || "";
  const telefoon = (formData.get("telefoon") as string)?.trim() || "";
  const onderwerp = (formData.get("onderwerp") as string)?.trim() || "";
  const bericht = (formData.get("bericht") as string)?.trim() || null;
  const consent = ((formData.get("consent") as string) || "").trim();

  if (!naam || !email || !telefoon || !onderwerp) {
    return { success: false, error: "Vul uw naam, e-mailadres, telefoonnummer en onderwerp in." };
  }

  if (consent !== "on") {
    return { success: false, error: "Ga akkoord met het privacybeleid en de algemene voorwaarden om verder te gaan." };
  }

  try {
    const supabase = getSupabaseServer();
    const { error } = await supabase.from("haruna_afspraken").insert({
      naam,
      email,
      telefoon,
      onderwerp,
      bericht: bericht || null,
    });

    if (error) {
      console.error("Supabase afspraak insert error:", {
        code: error.code,
        message: error.message,
        details: error.details,
        hint: error.hint,
      });
      return {
        success: false,
        error: "Versturen is mislukt. Probeer het later opnieuw of neem telefonisch contact op.",
      };
    }

    // Notify admin by email (non-blocking for the end-user).
    try {
      console.log("[resend] sending afspraak mail", { naam, email });
      await sendAdminNotificationEmail({
        kind: "afspraak",
        naam,
        email,
        telefoon,
        onderwerp,
        bericht,
      });
      console.log("[resend] afspraak mail sent");
    } catch (mailErr) {
      console.error("Resend afspraak email failed:", mailErr);
    }

    return { success: true };
  } catch (e) {
    console.error("submitAfspraakForm error (check Vercel env: NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY):", e);
    return {
      success: false,
      error: "Versturen is mislukt. Probeer het later opnieuw of bel ons even.",
    };
  }
}

const LEAD_TOPICS = ["hypotheek", "hypotheekberekening", "pensioen", "verzekeringen", "financiering", "overig"] as const;

export async function submitLeadForm(
  _prev: { success: boolean; error?: string },
  formData: FormData
): Promise<{ success: boolean; error?: string }> {
  if (isSpamSubmission(formData)) {
    return { success: true };
  }

  const naam = (formData.get("naam") as string)?.trim() || "";
  const email = (formData.get("email") as string)?.trim() || "";
  const telefoon = (formData.get("telefoon") as string)?.trim() || "";
  const onderwerp = (formData.get("onderwerp") as string)?.trim() || "";
  const bericht = (formData.get("bericht") as string)?.trim() || null;
  const toestemming = ((formData.get("toestemming") as string) || "").trim();

  if (!naam || !email || !onderwerp) {
    return { success: false, error: "Vul uw naam, e-mailadres en onderwerp in." };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { success: false, error: "Vul een geldig e-mailadres in." };
  }
  if (!(LEAD_TOPICS as readonly string[]).includes(onderwerp)) {
    return { success: false, error: "Kies waar wij u mee kunnen helpen." };
  }
  if (toestemming !== "on") {
    return { success: false, error: "Geef toestemming om contact met u op te nemen." };
  }

  try {
    const supabase = getSupabaseServer();
    const { error } = await supabase.from("haruna_afspraken").insert({
      naam,
      email,
      telefoon: telefoon || null,
      onderwerp,
      bericht: bericht || null,
    });

    if (error) {
      console.error("Supabase lead insert error:", {
        code: error.code,
        message: error.message,
        details: error.details,
        hint: error.hint,
      });
      return {
        success: false,
        error: "Versturen is mislukt. Probeer het later opnieuw of neem telefonisch contact op.",
      };
    }

    try {
      await sendAdminNotificationEmail({
        kind: "afspraak",
        naam,
        email,
        telefoon: telefoon || null,
        onderwerp,
        bericht,
      });
    } catch (mailErr) {
      console.error("Resend lead email failed:", mailErr);
    }

    return { success: true };
  } catch (e) {
    console.error("submitLeadForm error:", e);
    return {
      success: false,
      error: "Versturen is mislukt. Probeer het later opnieuw of bel ons even.",
    };
  }
}

export async function submitChecklistForm(
  _prev: { success: boolean },
  formData: FormData
): Promise<{ success: boolean }> {
  const email = formData.get("email") as string;

  // TODO: Integrate with email service / send checklist
  console.log("Checklist signup:", { email });

  return { success: true };
}

export async function submitNewsletterForm(
  _prev: { success: boolean; message?: string },
  formData: FormData
): Promise<{ success: boolean; message?: string }> {
  if (isSpamSubmission(formData)) {
    // Pretend success so bots do not learn the filter behavior.
    return { success: true, message: "Bedankt! U bent ingeschreven voor de nieuwsbrief." };
  }

  if (!isValidMathCheck(formData)) {
    return { success: false, message: "Controle mislukt. Beantwoord de som 3 + 4." };
  }

  const email = (formData.get("email") as string)?.trim() || "";
  const source = (formData.get("source") as string) || "footer";

  if (!email) {
    return { success: false, message: "Vul een e-mailadres in." };
  }

  try {
    const supabase = getSupabaseServer();
    const { error } = await supabase.from("haruna_newsletter_subscribers").insert({
      email,
      source: source === "nieuws" ? "nieuws" : "footer",
    });

    if (error) {
      if (error.code === "23505") {
        // Already subscribed; avoid spamming admin inbox.
        return { success: true, message: "Dit e-mailadres staat al ingeschreven." };
      }
      console.error("Supabase newsletter insert error:", {
        code: error.code,
        message: error.message,
        details: error.details,
        hint: error.hint,
      });
      return { success: false, message: "Inschrijven mislukt. Probeer het later opnieuw." };
    }

    // Notify admin by email (non-blocking for the end-user).
    try {
      console.log("[resend] sending newsletter mail", { email, source });
      await sendAdminNotificationEmail({
        kind: "newsletter",
        email,
        source: source === "nieuws" ? "nieuws" : "footer",
      });
      console.log("[resend] newsletter mail sent");
    } catch (mailErr) {
      console.error("Resend newsletter email failed:", mailErr);
    }

    return { success: true, message: "Bedankt! U bent ingeschreven voor de nieuwsbrief." };
  } catch (e) {
    console.error("submitNewsletterForm error:", e);
    // Often: missing SUPABASE_SERVICE_ROLE_KEY on Vercel, or wrong URL/key.
    return { success: false, message: "Inschrijven mislukt. Probeer het later opnieuw." };
  }
}
