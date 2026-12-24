import { useEffect, useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import html from "@/components/landing/landing.html?raw";
import css from "@/components/landing/landing.css?inline";

const markup = { __html: html };
const title = "Haseel — AI-powered receivables and collections";
const description = "Manage receivables, follow up with customers and track collections.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Tajawal:wght@400;700;800&family=Manrope:wght@400;700;800&display=swap",
      },
    ],
  }),
  component: LandingPage,
});

type Rpc = { rpc: (name: string, args: object) => PromiseLike<{ error: unknown }> };

function LandingPage() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const form = root.querySelector<HTMLFormElement>("#f")!;
    const status = root.querySelector<HTMLElement>("#s")!;
    const toggle = root.querySelector<HTMLButtonElement>("#lg")!;
    const say = (ar: string, en: string) => {
      status.textContent = root.lang === "ar" ? ar : en;
    };

    toggle.onclick = () => {
      const en = root.lang === "ar";
      root.lang = en ? "en" : "ar";
      root.dir = en ? "ltr" : "rtl";
      root.querySelectorAll<HTMLElement>("[data-en]").forEach((el) => {
        el.dataset.ar ??= el.textContent ?? "";
        el.textContent = (en ? el.dataset.en : el.dataset.ar) ?? "";
      });
      toggle.textContent = en ? "العربية" : "English";
      status.textContent = "";
    };

    form.onsubmit = async (event) => {
      event.preventDefault();
      const button = form.querySelector("button")!;
      const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
      if (button.disabled || data.website) return;
      if (!data.email.trim() || !data.company.trim()) {
        say("أدخل بريد العمل واسم الشركة.", "Enter your work email and company name.");
        return;
      }
      button.disabled = true;
      say("جارٍ الحفظ…", "Saving…");
      try {
        const { error } = await (supabase as unknown as Rpc).rpc("join_waitlist", {
          p_email: data.email,
          p_company: data.company,
          p_country: data.country,
          p_title: data.title,
        });
        if (error) throw error;
        form.reset();
        say(
          "تم تسجيلك! شكراً لاهتمامك بحصيل، وسنتواصل معك.",
          "You’re on the list! We’ll be in touch when early access becomes available.",
        );
      } catch {
        say(
          "تعذّر حفظ تسجيلك. حاول بعد دقيقة.",
          "We couldn’t save your registration. Please try again in a minute.",
        );
      }
      button.disabled = false;
    };

    supabase.auth.getSession().then(({ data }) => {
      if (data.session)
        root
          .querySelectorAll<HTMLAnchorElement>('a[href="/auth"]')
          .forEach((a) => (a.href = "/dashboard"));
    });

    root.classList.add("js");
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("on");
          observer.unobserve(entry.target);
        }),
      { threshold: 0.12 },
    );
    root.querySelectorAll("section:not(#top) .c, section .ui, ol").forEach((el) => {
      el.classList.add("rv");
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <style>{css}</style>
      <div ref={ref} className="lp" lang="ar" dir="rtl" dangerouslySetInnerHTML={markup} />
    </>
  );
}
