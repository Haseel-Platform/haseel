import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import PremiumLanding, { type Registration } from "@/components/landing/PremiumLanding";
import landingCss from "@/components/landing/premium.css?url";

const title = "Haseel — AI-powered receivables and collections";
const description = "Manage receivables, automate customer communication, and move collections forward with Haseel.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
    links: [
      { rel: "stylesheet", href: landingCss },
      { rel: "icon", href: "/haseel.svg", type: "image/svg+xml" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Tajawal:wght@400;500;700;800&display=swap",
      },
    ],
  }),
  component: LandingPage,
});

const url = import.meta.env.VITE_SUPABASE_URL?.trim();
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim();
const configured = Boolean(url && key);

async function register(entry: Registration) {
  if (!url || !key) throw new Error("Waitlist environment is not configured");
  // The RPC is intentionally granted to anon, including when a visitor has an app session.
  const response = await fetch(new URL("/rest/v1/rpc/join_waitlist", url), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: key,
      ...(key.startsWith("sb_publishable_") ? {} : { Authorization: `Bearer ${key}` }),
    },
    signal: AbortSignal.timeout(15000),
    body: JSON.stringify({
      p_email: entry.email,
      p_company: entry.company,
      p_country: entry.country,
      p_title: entry.title,
    }),
  });
  if (!response.ok) throw new Error("Registration was not confirmed");
}

function LandingPage() {
  const [appLink, setAppLink] = useState("/auth");
  useEffect(() => {
    if (!configured) return;
    let active = true;
    void supabase.auth.getSession().then(({ data }) => {
      if (active && data.session) setAppLink("/dashboard");
    }).catch(() => undefined);
    return () => { active = false; };
  }, []);
  return <PremiumLanding register={configured ? register : undefined} appLink={appLink} />;
}
