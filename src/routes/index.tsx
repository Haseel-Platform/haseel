import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BarChart3,
  BellRing,
  Bot,
  Check,
  CircleDollarSign,
  Clock3,
  FileText,
  Menu,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Users,
  Wallet,
  X,
  Zap,
} from "lucide-react";

import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Haseel — Get paid, intelligently." },
      {
        name: "description",
        content:
          "Haseel helps businesses manage receivables, follow up on invoices and collect payments with intelligent workflows.",
      },
      { property: "og:title", content: "Haseel — Get paid, intelligently." },
      {
        property: "og:description",
        content:
          "One intelligent workspace for invoices, payment tracking and customer collections.",
      },
    ],
  }),
  component: LandingPage,
});

function LandingPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let mounted = true;
    supabase.auth.getSession().then(({ data }) => {
      if (mounted) setIsAuthenticated(Boolean(data.session));
    });
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (mounted) setIsAuthenticated(Boolean(session));
    });
    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const primaryHref = isAuthenticated ? "/dashboard" : "/auth";

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#fbfdfb] text-[#14251d] selection:bg-[#c9f2d9] selection:text-[#123c29]">
      <Header
        primaryHref={primaryHref}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <section className="relative isolate overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -right-40 -top-44 h-[34rem] w-[34rem] rounded-full bg-[#dff4e7] blur-3xl" />
          <div className="absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-[#edf7ef] blur-3xl" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#d9e8dd] to-transparent" />
        </div>

        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-20 lg:grid-cols-[0.92fr_1.08fr] lg:gap-12 lg:px-12 lg:pb-32 lg:pt-28">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#d5e9dc] bg-white/80 px-3.5 py-2 text-xs font-semibold text-[#27734b] shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[#2d9a60]" />
              Receivables, without the busywork
            </div>

            <h1 className="mt-7 max-w-2xl text-[2.8rem] font-semibold leading-[1.04] tracking-[-0.055em] text-[#14251d] sm:text-6xl lg:text-[4.55rem]">
              Get paid
              <span className="block text-[#278653]">without chasing.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-[#607168] sm:text-lg">
              Haseel brings invoices, payment tracking and customer follow-ups
              into one intelligent receivables workspace — helping your
              business stay on top of what is owed and what needs to happen next.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link to={primaryHref}>
                <Button className="h-12 w-full rounded-xl bg-[#176b42] px-6 text-sm font-semibold text-white shadow-lg shadow-[#176b42]/15 transition hover:bg-[#125936] sm:w-auto">
                  {isAuthenticated ? "Open your workspace" : "Get started with Haseel"}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <a
                href="#how-it-works"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-[#dce8df] bg-white px-6 text-sm font-semibold text-[#30483a] transition hover:border-[#b9d8c4] hover:bg-[#f6fbf7]"
              >
                See how it works <ArrowDown className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-medium text-[#718178] sm:text-sm">
              <span className="inline-flex items-center gap-2"><Check className="h-4 w-4 text-[#29935a]" /> Built for SMEs and service businesses</span>
              <span className="inline-flex items-center gap-2"><Check className="h-4 w-4 text-[#29935a]" /> Human-controlled AI actions</span>
            </div>
          </div>

          <ReceivablesDashboard />
        </div>
      </section>

      <LogoStrip />

      <section className="border-y border-[#e8eee9] bg-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20 lg:px-12 lg:py-28">
          <div>
            <Eyebrow>THE PROBLEM</Eyebrow>
            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl">
              Sending an invoice is easy.
              <span className="block text-[#278653]">Getting paid is the work.</span>
            </h2>
            <p className="mt-6 text-base leading-8 text-[#6b7b71]">
              Payment follow-ups often live across spreadsheets, inboxes and
              messaging apps. The result is scattered information, inconsistent
              reminders and too much time spent asking what is still outstanding.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <ProblemCard icon={Clock3} title="Late follow-ups" text="Reminders get delayed when teams rely on manual tracking and memory." />
            <ProblemCard icon={FileText} title="Scattered records" text="Invoice status, customer conversations and payment promises sit in different places." />
            <ProblemCard icon={MessageCircle} title="Awkward conversations" text="Teams need to follow up consistently without damaging customer relationships." />
            <ProblemCard icon={BarChart3} title="Limited visibility" text="It is difficult to see what is due, what is overdue and which account needs attention." />
          </div>
        </div>
      </section>

      <section className="bg-[#f4f8f4]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <Eyebrow>INTRODUCING HASEEL</Eyebrow>
            <h2 className="mt-5 text-3xl font-semibold tracking-[-0.045em] sm:text-5xl">
              Your receivables, <span className="text-[#278653]">in one place.</span>
            </h2>
            <p className="mt-6 text-base leading-8 text-[#6b7b71] sm:text-lg">
              Haseel connects the everyday steps between issuing an invoice and
              receiving payment, so your team can manage the entire follow-up
              process with greater clarity and control.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            <PillarCard number="01" icon={FileText} title="Know what is owed" text="Organise customers, invoices, due dates and outstanding balances in a shared workspace." />
            <PillarCard number="02" icon={BellRing} title="Know what needs action" text="Keep overdue accounts, upcoming due dates and customer commitments visible." />
            <PillarCard number="03" icon={Zap} title="Move collections forward" text="Prepare consistent follow-ups and manage supported actions through clear workflows." />
          </div>
        </div>
      </section>

      <section id="how-it-works" className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <div className="max-w-2xl">
            <Eyebrow>HOW IT WORKS</Eyebrow>
            <h2 className="mt-5 text-3xl font-semibold tracking-[-0.04em] sm:text-5xl">
              From outstanding invoice to the next best action.
            </h2>
            <p className="mt-6 text-base leading-8 text-[#6b7b71] sm:text-lg">
              A simple operating cycle that gives your team context before
              action, and a clear record after every step.
            </p>
          </div>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StepCard number="01" icon={Wallet} title="Bring it together" text="Keep customer, invoice and payment information connected." />
            <StepCard number="02" icon={BarChart3} title="See the situation" text="Understand due dates, outstanding amounts and overdue accounts." />
            <StepCard number="03" icon={Bot} title="Prepare the follow-up" text="Use customer context to organise reminders and recommended next steps." />
            <StepCard number="04" icon={ShieldCheck} title="Act with control" text="Review important actions, execute supported workflows and keep a record." />
          </div>
        </div>
      </section>

      <section id="platform" className="border-y border-[#e5eee7] bg-[#f8fbf8]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <Eyebrow>THE HASEEL WORKSPACE</Eyebrow>
              <h2 className="mt-5 text-3xl font-semibold tracking-[-0.04em] sm:text-5xl">
                The essentials of getting paid, connected.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-[#718178]">
              Focused capabilities for the receivables lifecycle — designed to
              work together rather than become another disconnected tool.
            </p>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            <FeatureCard icon={Users} title="Customer records" items={["Customer profiles", "Contact details", "Financial history"]} />
            <FeatureCard icon={FileText} title="Invoice management" items={["Create and track invoices", "Due dates and statuses", "PDF invoice records"]} />
            <FeatureCard icon={Wallet} title="Payment tracking" items={["Record received payments", "Outstanding balances", "Payment history"]} />
            <FeatureCard icon={Clock3} title="Collections workflow" items={["Overdue visibility", "Reminder stages", "Payment commitments"]} />
            <FeatureCard icon={MessageCircle} title="Customer communication" items={["WhatsApp-ready workflows", "Follow-up context", "Conversation history"]} />
            <FeatureCard icon={BarChart3} title="Receivables visibility" items={["Outstanding overview", "Overdue summaries", "Operational activity"]} />
          </div>
        </div>
      </section>

      <section id="intelligence" className="overflow-hidden bg-[#123e2b] text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-[0.92fr_1.08fr] lg:px-12 lg:py-28">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-semibold text-[#c7f0d4]">
              <Sparkles className="h-4 w-4" /> HASEEL AI INTELLIGENCE ENGINE
            </div>
            <h2 className="mt-6 text-3xl font-semibold leading-tight tracking-[-0.045em] sm:text-5xl">
              Intelligence that moves receivables forward.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-8 text-[#c3d7ca]">
              The intelligence layer connects financial information, customer
              context and business rules to help prepare and coordinate the next
              step — while keeping your team in control.
            </p>
            <div className="mt-9 space-y-5">
              <Capability title="Understands context" text="Reads relevant customer, invoice, payment and follow-up information." />
              <Capability title="Identifies priorities" text="Highlights overdue items and accounts that may need attention." />
              <Capability title="Prepares actions" text="Helps organise reminders and supported financial workflows." />
              <Capability title="Respects permissions" text="Keeps approvals and restricted actions within the business's control." />
            </div>
          </div>
          <AIWorkspace />
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <Eyebrow>BUILT AROUND TRUST</Eyebrow>
            <h2 className="mt-5 text-3xl font-semibold tracking-[-0.04em] sm:text-5xl">
              Automation with the right level of control.
            </h2>
            <p className="mt-6 text-base leading-8 text-[#6b7b71] sm:text-lg">
              Financial workflows need clarity and accountability. Haseel is
              designed to distinguish routine preparation from actions that
              require review or human judgement.
            </p>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            <ControlCard label="SUPPORTED AUTOMATION" title="Routine operations" text="Structured, low-risk tasks can be handled within configured workflows." items={["Organise records", "Calculate balances", "Prepare summaries"]} />
            <ControlCard label="REVIEW REQUIRED" title="Approval before action" text="External communication and selected financial actions can be presented for review." items={["Customer reminders", "Invoice communication", "Payment arrangements"]} featured />
            <ControlCard label="HUMAN JUDGEMENT" title="Stay in control" text="Sensitive or high-impact decisions remain with the authorised people in your business." items={["Write-offs", "Disputes and exceptions", "Restricted financial decisions"]} />
          </div>
        </div>
      </section>

      <section className="bg-[#f4f8f4]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:px-12 lg:py-28">
          <div>
            <Eyebrow>MADE FOR REAL CONVERSATIONS</Eyebrow>
            <h2 className="mt-5 text-3xl font-semibold tracking-[-0.04em] sm:text-5xl">
              Keep the conversation moving. Keep the record in Haseel.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-8 text-[#6b7b71]">
              Payment follow-up is also a customer conversation. Haseel helps
              businesses bring communication and receivables context closer
              together, including WhatsApp-oriented workflows.
            </p>
            <ul className="mt-8 space-y-3 text-sm text-[#40584a]">
              {["Share invoice details with customers", "Keep follow-up context connected", "Record payment commitments", "Maintain a clear activity history"].map((item) => (
                <li key={item} className="flex items-center gap-3"><Check className="h-4 w-4 text-[#278653]" />{item}</li>
              ))}
            </ul>
          </div>
          <WhatsAppPreview />
        </div>
      </section>

      <section id="roadmap" className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <div className="max-w-2xl">
            <Eyebrow>PRODUCT DIRECTION</Eyebrow>
            <h2 className="mt-5 text-3xl font-semibold tracking-[-0.04em] sm:text-5xl">
              Start focused. Build with purpose.
            </h2>
            <p className="mt-6 text-base leading-8 text-[#6b7b71]">
              Haseel starts with the receivables workflow. Broader financial
              capabilities are a direction for future development, not a
              promise that every capability is available today.
            </p>
          </div>
          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            <div className="rounded-3xl border border-[#cfe5d5] bg-[#f5faf6] p-7 sm:p-9">
              <div className="inline-flex rounded-full bg-[#dff3e5] px-3 py-1.5 text-xs font-bold text-[#176b42]">FOUNDATION</div>
              <h3 className="mt-5 text-2xl font-semibold">Receivables operations</h3>
              <p className="mt-3 text-sm leading-7 text-[#6b7b71]">The initial product focus: customer records, invoices, payment tracking, collections workflows and operational visibility.</p>
              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {["Customers & invoices", "Payment records", "Overdue follow-ups", "Payment commitments", "Activity history", "AI-assisted workflows"].map((x) => <div key={x} className="flex items-center gap-2 text-sm text-[#385442]"><Check className="h-4 w-4 text-[#278653]" />{x}</div>)}
              </div>
            </div>
            <div className="rounded-3xl border border-[#e5ebe6] bg-white p-7 sm:p-9">
              <div className="inline-flex rounded-full bg-[#f0f3f0] px-3 py-1.5 text-xs font-bold text-[#65736a]">FUTURE DIRECTION</div>
              <h3 className="mt-5 text-2xl font-semibold">A broader financial layer</h3>
              <p className="mt-3 text-sm leading-7 text-[#6b7b71]">Potential extensions as customer needs, partnerships and product validation guide development.</p>
              <div className="mt-7 space-y-4">
                <FutureItem title="Cash-flow intelligence" text="More forward-looking financial visibility." />
                <FutureItem title="Financial integrations" text="Connections to relevant banking and payment infrastructure." />
                <FutureItem title="Accounting and compliance workflows" text="Reduce operational gaps between receivables and finance." />
                <FutureItem title="Financing pathways" text="Explore access to suitable financing options for eligible businesses." />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f4f8f4] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#123e2b] px-7 py-12 text-white sm:px-12 sm:py-16 lg:px-16">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto]">
            <div className="max-w-3xl">
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#b9e8c8]">HASEEL</div>
              <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.045em] sm:text-5xl">
                Spend less time chasing payments. More time moving your business forward.
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-8 text-[#c3d7ca]">
                Bring your receivables into one clearer, more intelligent workflow.
              </p>
            </div>
            <Link to={primaryHref}>
              <Button className="h-12 w-full rounded-xl bg-[#d9f3e1] px-6 font-semibold text-[#16452e] hover:bg-white sm:w-auto">
                {isAuthenticated ? "Open Haseel" : "Get started"}
                <ArrowUpRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

function Header({
  primaryHref,
  mobileOpen,
  setMobileOpen,
}: {
  primaryHref: "/auth" | "/dashboard";
  mobileOpen: boolean;
  setMobileOpen: (value: boolean) => void;
}) {
  const links = [
    ["How it works", "#how-it-works"],
    ["Platform", "#platform"],
    ["AI engine", "#intelligence"],
    ["Roadmap", "#roadmap"],
  ];
  return (
    <header className="sticky top-0 z-50 border-b border-[#e8eee9] bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#176b42] text-white shadow-md shadow-[#176b42]/15">
            <span className="text-xl font-bold tracking-tight">h</span>
          </div>
          <div>
            <div className="text-[17px] font-bold tracking-[-0.04em] text-[#173b29]">haseel</div>
            <div className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#829188]">Receivables intelligence</div>
          </div>
        </Link>
        <nav className="hidden items-center gap-8 lg:flex">
          {links.map(([label, href]) => <a key={href} href={href} className="text-sm font-medium text-[#64746a] transition hover:text-[#176b42]">{label}</a>)}
          <Link to="/auth" className="text-sm font-medium text-[#64746a] hover:text-[#176b42]">Sign in</Link>
          <Link to={primaryHref}>
            <Button className="h-10 rounded-lg bg-[#176b42] px-5 text-sm font-semibold text-white hover:bg-[#125936]">{primaryHref === "/dashboard" ? "Open workspace" : "Get started"}<ArrowRight className="ml-2 h-4 w-4" /></Button>
          </Link>
        </nav>
        <button type="button" aria-label={mobileOpen ? "Close menu" : "Open menu"} onClick={() => setMobileOpen(!mobileOpen)} className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#e2ebe4] text-[#244c35] lg:hidden">
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {mobileOpen && <div className="border-t border-[#e8eee9] bg-white px-5 py-4 shadow-lg lg:hidden">
        <nav className="mx-auto flex max-w-7xl flex-col gap-1">
          {links.map(([label, href]) => <a key={href} href={href} onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-3 text-sm font-medium text-[#52665a] hover:bg-[#f3f8f4]">{label}</a>)}
          <Link to="/auth" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-3 text-sm font-medium text-[#52665a] hover:bg-[#f3f8f4]">Sign in</Link>
          <Link to={primaryHref} onClick={() => setMobileOpen(false)} className="mt-2"><Button className="h-11 w-full rounded-lg bg-[#176b42] text-white hover:bg-[#125936]">Get started<ArrowRight className="ml-2 h-4 w-4" /></Button></Link>
        </nav>
      </div>}
    </header>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#278653]">{children}</div>;
}

function ReceivablesDashboard() {
  return (
    <div className="relative mx-auto w-full max-w-[650px]">
      <div className="absolute -inset-5 rounded-[2rem] bg-[#bfe8cd]/50 blur-3xl" />
      <div className="relative overflow-hidden rounded-[1.5rem] border border-[#dfe9e1] bg-white shadow-[0_30px_90px_rgba(22,65,39,0.13)]">
        <div className="flex items-center justify-between border-b border-[#edf1ed] px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2"><div className="h-2.5 w-2.5 rounded-full bg-[#e6b6a9]" /><div className="h-2.5 w-2.5 rounded-full bg-[#ead59b]" /><div className="h-2.5 w-2.5 rounded-full bg-[#9bc9a8]" /></div>
          <div className="rounded-md bg-[#f5f8f5] px-3 py-1.5 text-[10px] font-medium text-[#839188]">workspace.haseel</div>
          <div className="h-6 w-6 rounded-full bg-[#e4f2e8]" />
        </div>
        <div className="grid min-h-[430px] grid-cols-[54px_1fr] sm:grid-cols-[150px_1fr]">
          <aside className="border-r border-[#edf1ed] bg-[#fbfdfb] p-2 sm:p-4">
            <div className="mb-6 flex h-8 items-center justify-center rounded-lg bg-[#e4f3e8] text-[#176b42]"><CircleDollarSign className="h-4 w-4" /></div>
            <div className="space-y-2">
              {[["Overview", BarChart3], ["Customers", Users], ["Invoices", FileText], ["Payments", Wallet], ["Collections", BellRing]].map(([label, Icon], i) => {
                const I = Icon as typeof BarChart3;
                return <div key={String(label)} className={`flex items-center gap-2 rounded-lg px-2 py-2 text-[10px] ${i === 0 ? "bg-[#eaf5ed] font-semibold text-[#176b42]" : "text-[#9aa69e]"}`}><I className="h-3.5 w-3.5 shrink-0" /><span className="hidden sm:block">{String(label)}</span></div>;
              })}
            </div>
          </aside>
          <div className="min-w-0 p-3 sm:p-6">
            <div className="flex items-start justify-between gap-2">
              <div><div className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#91a097]">Receivables overview</div><div className="mt-1 text-lg font-bold tracking-tight text-[#1b3526] sm:text-xl">Good morning.</div><div className="mt-1 text-[10px] text-[#8a9990] sm:text-xs">Here is where your receivables stand.</div></div>
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#eaf5ed] text-[#278653]"><Bot className="h-4 w-4" /></div>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-2">
              <Metric label="Outstanding" value="AED 84.5k" change="Across open invoices" />
              <Metric label="Overdue" value="AED 26.8k" change="Needs follow-up" />
              <Metric label="Due soon" value="AED 12.4k" change="Next 7 days" />
            </div>
            <div className="mt-4 rounded-xl border border-[#e9f0ea] p-3 sm:p-4">
              <div className="flex items-center justify-between"><div className="text-xs font-bold text-[#304c39]">Collection priorities</div><div className="text-[9px] text-[#94a198]">Illustrative data</div></div>
              <div className="mt-4 space-y-3">
                {[["Northstar Studio","AED 8,400","12 days overdue","bg-[#e6f4ea] text-[#278653]"],["Cedar Consulting","AED 6,200","7 days overdue","bg-[#fff3df] text-[#b77924]"],["Atlas Works","AED 4,850","Due tomorrow","bg-[#f0f3f1] text-[#718078]"]].map(([name, amount, due, style]) => <div key={name} className="flex items-center justify-between gap-2 border-b border-[#f0f3f0] pb-3 last:border-0 last:pb-0"><div className="min-w-0"><div className="truncate text-[10px] font-semibold text-[#3d5545] sm:text-xs">{name}</div><div className="mt-1 text-[9px] text-[#98a49c]">{due}</div></div><div className="text-right"><div className="text-[10px] font-bold text-[#304c39] sm:text-xs">{amount}</div><span className={`mt-1 inline-flex rounded-full px-2 py-0.5 text-[8px] font-semibold ${style}`}>{due === "Due tomorrow" ? "Upcoming" : "Follow up"}</span></div></div>)}
              </div>
            </div>
            <div className="mt-4 rounded-xl bg-[#f1f8f3] p-3 sm:p-4">
              <div className="flex items-center gap-2 text-[10px] font-bold text-[#24633d]"><Sparkles className="h-3.5 w-3.5" /> Haseel Intelligence</div>
              <p className="mt-2 text-[10px] leading-5 text-[#597364] sm:text-xs">There are 7 overdue invoices that may need attention. I’ve organised the accounts by priority and prepared suggested follow-ups.</p>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#dcecdf] bg-white px-3 py-2"><span className="text-[9px] font-semibold text-[#54715d]">Review 4 suggested follow-ups</span><span className="rounded-md bg-[#176b42] px-2.5 py-1 text-[9px] font-semibold text-white">Review actions</span></div>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-[#edf1ed] bg-[#fbfdfb] px-4 py-2.5 text-[9px] text-[#9aa69e] sm:px-6"><span>Sample workspace preview</span><span className="inline-flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-[#49a66b]" /> Illustrative interface</span></div>
      </div>
    </div>
  );
}

function Metric({ label, value, change }: { label: string; value: string; change: string }) {
  return <div className="min-w-0 rounded-lg border border-[#edf1ed] p-2 sm:rounded-xl sm:p-3"><div className="truncate text-[8px] font-medium text-[#8b9a90] sm:text-[10px]">{label}</div><div className="mt-1 truncate text-[12px] font-bold tracking-tight text-[#244331] sm:text-base">{value}</div><div className="mt-1 hidden truncate text-[8px] text-[#9aa69e] sm:block">{change}</div></div>;
}

function LogoStrip() {
  return <section className="border-y border-[#e8eee9] bg-white"><div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-7 sm:px-8 md:flex-row lg:px-12"><p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#9aa69e]">A clearer way to manage receivables</p><div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs font-semibold text-[#839188] sm:gap-x-12"><span>INVOICES</span><span>PAYMENTS</span><span>COLLECTIONS</span><span>INTELLIGENCE</span></div></div></section>;
}

function ProblemCard({ icon: Icon, title, text }: any) {
  return <div className="rounded-2xl border border-[#e8eee9] bg-[#fbfdfb] p-6 transition hover:-translate-y-1 hover:border-[#c9e2d0] hover:shadow-lg hover:shadow-[#234b32]/5"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e9f5ec] text-[#278653]"><Icon className="h-5 w-5" /></div><h3 className="mt-5 text-base font-semibold text-[#294333]">{title}</h3><p className="mt-2 text-sm leading-6 text-[#78877e]">{text}</p></div>;
}

function PillarCard({ number, icon: Icon, title, text }: any) {
  return <div className="rounded-2xl border border-[#e1ebe3] bg-white p-7 shadow-sm shadow-[#1b4b2d]/[0.03]"><div className="flex items-center justify-between"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eaf5ed] text-[#278653]"><Icon className="h-5 w-5" /></div><span className="text-xs font-bold tracking-[0.16em] text-[#b0bdb4]">{number}</span></div><h3 className="mt-7 text-lg font-semibold text-[#294333]">{title}</h3><p className="mt-3 text-sm leading-7 text-[#78877e]">{text}</p></div>;
}

function StepCard({ number, icon: Icon, title, text }: any) {
  return <div className="relative rounded-2xl border border-[#e7eee8] bg-white p-6"><div className="flex items-center justify-between"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eaf5ed] text-[#278653]"><Icon className="h-5 w-5" /></div><span className="text-xs font-bold tracking-[0.15em] text-[#b1bdb4]">{number}</span></div><h3 className="mt-6 text-base font-semibold text-[#294333]">{title}</h3><p className="mt-2 text-sm leading-6 text-[#78877e]">{text}</p></div>;
}

function FeatureCard({ icon: Icon, title, items }: any) {
  return <div className="rounded-2xl border border-[#e5ece6] bg-white p-6 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-[#1d4a2d]/[0.06]"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eaf5ed] text-[#278653]"><Icon className="h-5 w-5" /></div><h3 className="mt-5 text-base font-semibold text-[#294333]">{title}</h3><ul className="mt-4 space-y-2.5">{items.map((item: string) => <li key={item} className="flex items-center gap-2 text-xs text-[#78877e]"><Check className="h-3.5 w-3.5 text-[#39945d]" />{item}</li>)}</ul></div>;
}

function Capability({ title, text }: any) {
  return <div className="flex gap-3"><div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#bce9ca]"><Check className="h-3.5 w-3.5" /></div><div><div className="text-sm font-semibold text-white">{title}</div><p className="mt-1 text-sm leading-6 text-[#b9d1c1]">{text}</p></div></div>;
}

function AIWorkspace() {
  return <div className="rounded-[1.5rem] border border-white/15 bg-[#194c35] p-4 shadow-2xl shadow-black/20 sm:p-6"><div className="flex items-center justify-between border-b border-white/10 pb-4"><div className="flex items-center gap-3"><div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#d8f2df] text-[#176b42]"><Sparkles className="h-4 w-4" /></div><div><div className="text-sm font-semibold">Haseel Intelligence</div><div className="mt-0.5 text-[10px] text-[#b8d4c2]">Receivables assistant · Preview</div></div></div><span className="rounded-full bg-white/10 px-2.5 py-1 text-[9px] font-semibold text-[#d4f0dc]">Illustrative</span></div><div className="mt-6 rounded-2xl bg-white/[0.08] p-4"><div className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#b8d4c2]">Your request</div><p className="mt-2 text-sm leading-6 text-white">“Which customers should I follow up with today?”</p></div><div className="mt-4 rounded-2xl bg-[#f8fcf9] p-4 text-[#294333]"><div className="flex items-center gap-2 text-xs font-bold"><Bot className="h-4 w-4 text-[#278653]" /> Suggested priorities</div><p className="mt-3 text-xs leading-6 text-[#718178]">I found accounts with overdue invoices and organised them by due date, outstanding amount and follow-up status.</p><div className="mt-4 space-y-2">{[["Northstar Studio","AED 8,400","12 days overdue"],["Cedar Consulting","AED 6,200","7 days overdue"],["Atlas Works","AED 4,850","Due tomorrow"]].map(([a,b,c]) => <div key={a} className="flex items-center justify-between gap-2 rounded-lg border border-[#e8eee9] bg-white px-3 py-2"><div><div className="text-[10px] font-semibold">{a}</div><div className="mt-0.5 text-[9px] text-[#94a198]">{c}</div></div><div className="text-[10px] font-bold">{b}</div></div>)}</div><div className="mt-4 flex items-center gap-2 rounded-lg bg-[#eaf5ed] px-3 py-2 text-[10px] font-semibold text-[#24633d]"><ShieldCheck className="h-4 w-4" /> Review suggested actions before sending</div></div></div>;
}

function ControlCard({ label, title, text, items, featured = false }: any) {
  return <div className={`rounded-2xl border p-6 ${featured ? "border-[#b9ddc4] bg-[#f4faf5] shadow-lg shadow-[#1d4a2d]/[0.05]" : "border-[#e7eee8] bg-white"}`}><div className={`text-[9px] font-bold tracking-[0.16em] ${featured ? "text-[#278653]" : "text-[#98a59c]"}`}>{label}</div><h3 className="mt-4 text-lg font-semibold text-[#294333]">{title}</h3><p className="mt-2 min-h-[66px] text-sm leading-6 text-[#78877e]">{text}</p><div className="mt-5 space-y-3">{items.map((item: string) => <div key={item} className="flex items-center gap-2 text-xs text-[#53675a]"><Check className={`h-3.5 w-3.5 ${featured ? "text-[#278653]" : "text-[#9bad9f]"}`} />{item}</div>)}</div></div>;
}

function WhatsAppPreview() {
  return <div className="mx-auto w-full max-w-md rounded-[2rem] border border-[#dfe9e1] bg-white p-3 shadow-xl shadow-[#214c31]/10"><div className="rounded-[1.5rem] bg-[#f0f5f0] p-4"><div className="flex items-center gap-3 rounded-xl bg-white p-3"><div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#dff1e4] text-[#278653]"><MessageCircle className="h-4 w-4" /></div><div><div className="text-xs font-semibold text-[#294333]">Customer conversation</div><div className="text-[9px] text-[#9aa69e]">WhatsApp-style preview</div></div></div><div className="mt-5 space-y-3"><div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-[#dff1e4] p-3 text-xs leading-5 text-[#3e5b47]">Hello, your invoice is due tomorrow. You can review the details using the invoice shared with you.</div><div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-white p-3 text-xs leading-5 text-[#52665a] shadow-sm">Thanks. Can I confirm the payment for Tuesday?</div><div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-[#dff1e4] p-3 text-xs leading-5 text-[#3e5b47]">Of course. Your payment commitment can be recorded for Tuesday.</div><div className="rounded-xl border border-[#dcecdf] bg-white p-3"><div className="flex items-center gap-2 text-[10px] font-bold text-[#278653]"><BadgeCheck className="h-4 w-4" /> Haseel activity</div><div className="mt-1 text-xs text-[#52665a]">Payment commitment recorded for review.</div></div></div></div></div>;
}

function FutureItem({ title, text }: any) {
  return <div className="flex gap-3 border-b border-[#edf1ed] pb-4 last:border-0 last:pb-0"><div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#a8cdb2]" /><div><div className="text-sm font-semibold text-[#405849]">{title}</div><p className="mt-1 text-xs leading-5 text-[#8a9990]">{text}</p></div></div>;
}

function Footer() {
  return <footer className="border-t border-[#e6ede7] bg-white"><div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12"><div><Link to="/" className="text-lg font-bold tracking-[-0.04em] text-[#173b29]">haseel</Link><p className="mt-2 text-xs text-[#89978e]">Intelligent receivables for modern businesses.</p></div><div className="flex flex-wrap gap-x-6 gap-y-3 text-xs font-medium text-[#718178]"><a href="#how-it-works" className="hover:text-[#176b42]">How it works</a><a href="#platform" className="hover:text-[#176b42]">Platform</a><a href="#intelligence" className="hover:text-[#176b42]">AI engine</a><Link to="/auth" className="hover:text-[#176b42]">Sign in</Link><Link to="/dashboard" className="hover:text-[#176b42]">Dashboard</Link></div><div className="text-[10px] text-[#a0aaa3]">© {new Date().getFullYear()} Haseel. All rights reserved.</div></div></footer>;
}
