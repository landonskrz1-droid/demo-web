"use client";

import * as React from "react";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

const DEMO = {
  brandName: "Jacked Detailing",
  tagline: "Mobile Detailing Website Demo",
  subtagline:
    "A clean, modern local-service layout with proof (before/after), clear packages, and a working lead form.",
  formspreeEndpoint: "https://formspree.io/f/xgolkqnw",
};

export default function Home() {
  return (
    <main className={`${inter.className} min-h-screen bg-[#F4F5F7] text-zinc-900`}>
      <Header />

      {/* HERO */}
      <section className="relative overflow-hidden">
        {/* Soft branded background (light gray + subtle accent) */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-sky-300/35 blur-3xl" />
          <div className="absolute right-[-160px] top-40 h-[520px] w-[520px] rounded-full bg-blue-300/25 blur-3xl" />
          <div className="absolute inset-0 bg-gradient-to-b from-white/0 via-[#F4F5F7]/55 to-[#F4F5F7]" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 pb-10 pt-10 md:pb-14 md:pt-14">
          <div className="grid items-center gap-10 md:grid-cols-[1.1fr_.9fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/80 px-3 py-1 text-xs text-zinc-700 shadow-sm backdrop-blur">
                <span className="h-2 w-2 rounded-full bg-sky-600" />
                Portfolio demo • Minimal branding • Working form
              </div>

              <h1 className="mt-5 text-4xl font-semibold tracking-tight md:text-6xl">
                Clean, branded websites{" "}
                <span className="text-sky-700">that book jobs</span>
              </h1>

              {/* ✅ ADDED LINE (only change) */}
              <p className="mt-3 text-sm font-semibold text-sky-700">
                Portfolio demo — I build booking websites like this for local service businesses.
              </p>

              <p className="mt-4 max-w-xl text-lg leading-relaxed text-zinc-600">
                {DEMO.subtagline}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-xl bg-zinc-900 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-zinc-800"
                >
                  Open demo quote form
                </a>
                <a
                  href="#work"
                  className="inline-flex items-center justify-center rounded-xl border border-zinc-300 bg-white px-5 py-3 text-sm font-medium text-zinc-900 hover:bg-zinc-50"
                >
                  View proof gallery
                </a>
              </div>

              <div className="mt-10 grid gap-3 sm:grid-cols-3">
                <Kpi title="Proof-first" desc="Before/after builds trust." />
                <Kpi title="Minimal branding" desc="Accent color + clean layout." />
                <Kpi title="Lead capture" desc="Formspree to email." />
              </div>

              <p className="mt-6 text-sm text-zinc-500">
                Demo only — no phone number or location displayed.
              </p>
            </div>

            <div className="relative">
              <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-[0_22px_60px_-35px_rgba(0,0,0,0.25)]">
                <img
                  src="/hero.jpg"
                  alt="Detailing demo hero"
                  className="h-[420px] w-full object-cover md:h-[520px]"
                />
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <MiniCard title="Fast customization" desc="Swap logo, photos, copy, colors." />
                <MiniCard title="Client-ready" desc="Looks like a real local brand." />
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-6xl px-4">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-zinc-300 to-transparent" />
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="mx-auto max-w-6xl px-4 py-14">
        <SectionHeader
          title="Services"
          subtitle="Example package layout (demo content)."
          actionLabel="Demo form"
          actionHref="#contact"
        />

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <ServiceCard
            featured
            title="Interior Detail"
            price="Example: $149+"
            items={["Full vacuum + wipe down", "Glass + plastics cleaned", "Light stain treatment", "Finishing touches"]}
          />
          <ServiceCard
            title="Exterior Detail"
            price="Example: $129+"
            items={["Foam wash + rinse", "Wheels + tires cleaned", "Sealant protection", "Final dressing"]}
          />
          <ServiceCard
            title="Full Detail"
            price="Example: $249+"
            items={["Interior + exterior", "Deeper clean", "Best value", "Great for resale prep"]}
          />
        </div>
      </section>

      {/* WORK */}
      <Gallery />

      {/* REVIEWS */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <SectionHeader
            title="Reviews"
            subtitle="Demo testimonials layout (swap with real ones for clients)."
            actionLabel="Contact"
            actionHref="#contact"
          />

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <ReviewCard
              quote="Looks professional and loads fast. Doesn’t feel like a template."
              name="Demo Review"
              meta="Local service owner"
            />
            <ReviewCard
              quote="The before/after gallery makes it easy to trust the service."
              name="Demo Review"
              meta="Detailing operator"
            />
            <ReviewCard
              quote="Form goes straight to email. Easy to follow up."
              name="Demo Review"
              meta="Small business"
            />
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-[#F4F5F7]">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <SectionHeader
            title="Demo quote form"
            subtitle="This form is functional and submits to Formspree (so you can prove lead capture works)."
            actionLabel="Back to top"
            actionHref="#"
          />

          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {/* FORM (with service dropdown, vehicle, etc.) */}
            <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
              <QuoteForm />
            </div>

            {/* SIDE CARD */}
            <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <img src="/logo.png" alt="Demo logo" className="h-10 w-auto" />
                <div>
                  <div className="text-lg font-semibold">{DEMO.brandName}</div>
                  <div className="text-sm text-zinc-600">Portfolio demo template</div>
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-zinc-200 bg-[#F4F5F7] p-4 text-sm text-zinc-700">
                <div className="font-semibold text-zinc-900">What this demo shows</div>
                <ul className="mt-2 space-y-2">
                  <li>• Clean brand system (gray base + accent)</li>
                  <li>• Proof-first gallery</li>
                  <li>• Packages section</li>
                  <li>• Working Formspree lead capture</li>
                </ul>
              </div>

              <div className="mt-6 text-sm text-zinc-500">
                Demo only — no phone/location displayed. Client sites get real info + domain.
              </div>
            </div>
          </div>

          <footer className="mt-12 border-t border-zinc-200 pt-6 text-sm text-zinc-500">
            © {new Date().getFullYear()} Portfolio Demo. Not an active business listing.
          </footer>
        </div>
      </section>

      <MobileStickyCTA />
    </main>
  );
}

/* ---------------- Quote Form (Formspree) ---------------- */

function QuoteForm() {
  const [status, setStatus] = React.useState<"idle" | "sending" | "success" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch(DEMO.formspreeEndpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });

      if (res.ok) {
        form.reset();
        setStatus("success");
        return;
      }
      setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm">
        <div className="font-semibold text-emerald-900">Submitted ✅</div>
        <div className="mt-1 text-emerald-800">
          Formspree received it. Check your email inbox.
        </div>
        <button
          type="button"
          className="mt-4 rounded-xl bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
          onClick={() => setStatus("idle")}
        >
          Send another test
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-4">
        <div className="text-sm font-semibold">Request a demo quote</div>
        <div className="text-xs text-zinc-500">
          This is a real submission (Formspree). Use it to prove lead capture.
        </div>
      </div>

      <form onSubmit={onSubmit} className="space-y-4">
        <input type="hidden" name="_subject" value="New Demo Website Quote Request" />
        <input type="hidden" name="site_type" value="Portfolio Demo" />

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Name">
            <input
              name="name"
              required
              className="w-full rounded-xl border border-zinc-300 px-4 py-3 outline-none focus:ring-2 focus:ring-sky-200"
              placeholder="Your name"
            />
          </Field>

          <Field label="Email">
            <input
              name="email"
              type="email"
              required
              className="w-full rounded-xl border border-zinc-300 px-4 py-3 outline-none focus:ring-2 focus:ring-sky-200"
              placeholder="you@example.com"
            />
          </Field>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Vehicle">
            <input
              name="vehicle"
              className="w-full rounded-xl border border-zinc-300 px-4 py-3 outline-none focus:ring-2 focus:ring-sky-200"
              placeholder="e.g., F-150, Honda Accord"
            />
          </Field>

          <Field label="Service wanted">
            <select
              name="service"
              defaultValue=""
              className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-sky-200"
            >
              <option value="" disabled>
                Select one
              </option>
              <option>Interior Detail</option>
              <option>Exterior Detail</option>
              <option>Full Detail</option>
              <option>Not sure</option>
            </select>
          </Field>
        </div>

        <Field label="Condition / Notes">
          <textarea
            name="message"
            rows={5}
            className="w-full rounded-xl border border-zinc-300 px-4 py-3 outline-none focus:ring-2 focus:ring-sky-200"
            placeholder="Example: pet hair, stains, heavy dirt, preferred day/time..."
          />
        </Field>

        <button
          type="submit"
          disabled={status === "sending"}
          className="w-full rounded-xl bg-sky-700 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-sky-800 disabled:opacity-60"
        >
          {status === "sending" ? "Sending..." : "Send request"}
        </button>

        {status === "error" ? (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-3 text-sm text-red-800">
            Something went wrong. Try again.
          </div>
        ) : null}
      </form>
    </div>
  );
}

/* ---------------- Gallery ---------------- */

function Gallery() {
  const images = [
    { src: "/before1.jpg", label: "Before" },
    { src: "/after1.jpg", label: "After" },
    { src: "/before2.jpg", label: "Before" },
    { src: "/after2.jpg", label: "After" },
  ];

  const [open, setOpen] = React.useState<number | null>(null);

  return (
    <section id="work" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <SectionHeader
          title="Before & after"
          subtitle="Proof-first layout. Tap an image to view larger."
          actionLabel="Demo form"
          actionHref="#contact"
        />

        <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
          {images.map((img, idx) => (
            <button
              key={`${img.src}-${idx}`}
              type="button"
              onClick={() => setOpen(idx)}
              className="group overflow-hidden rounded-2xl border border-zinc-200 bg-white text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex items-center justify-between px-3 py-2 text-xs text-zinc-500">
                <span className="font-medium text-zinc-700">{img.label}</span>
                <span className="text-sky-700">View</span>
              </div>
              <div className="aspect-square bg-zinc-100">
                <img
                  src={img.src}
                  alt={img.label}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                />
              </div>
            </button>
          ))}
        </div>

        <Lightbox
          openIndex={open}
          images={images}
          onClose={() => setOpen(null)}
          onPrev={() => setOpen((v) => (v === null ? null : (v + images.length - 1) % images.length))}
          onNext={() => setOpen((v) => (v === null ? null : (v + 1) % images.length))}
        />
      </div>
    </section>
  );
}

/* ---------------- UI Components ---------------- */

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <a href="#" className="flex items-center gap-3">
          <img src="/logo.png" alt="Demo logo" className="h-9 w-auto" />
          <span className="hidden text-sm font-medium text-zinc-600 sm:inline">
            Portfolio Demo
          </span>
        </a>

        <nav className="hidden gap-6 text-sm text-zinc-700 md:flex">
          <a href="#services" className="hover:text-zinc-900">Services</a>
          <a href="#work" className="hover:text-zinc-900">Gallery</a>
          <a href="#contact" className="hover:text-zinc-900">Contact</a>
        </nav>

        <a
          href="#contact"
          className="rounded-xl bg-zinc-900 px-4 py-2 text-sm font-semibold text-white hover:bg-zinc-800"
        >
          Demo form
        </a>
      </div>
    </header>
  );
}

function SectionHeader({
  title,
  subtitle,
  actionLabel,
  actionHref,
}: {
  title: string;
  subtitle: string;
  actionLabel: string;
  actionHref: string;
}) {
  return (
    <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
        <p className="mt-2 text-zinc-600">{subtitle}</p>
      </div>
      <a
        href={actionHref}
        className="w-fit rounded-xl border border-zinc-300 bg-white px-4 py-2 text-sm font-medium hover:bg-zinc-50"
      >
        {actionLabel}
      </a>
    </div>
  );
}

function Kpi({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm">
      <div className="font-semibold">{title}</div>
      <div className="mt-1 text-sm text-zinc-600">{desc}</div>
    </div>
  );
}

function MiniCard({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm">
      <div className="font-semibold">{title}</div>
      <div className="mt-1 text-sm text-zinc-600">{desc}</div>
    </div>
  );
}

function ServiceCard({
  title,
  price,
  items,
  featured,
}: {
  title: string;
  price: string;
  items: string[];
  featured?: boolean;
}) {
  return (
    <div
      className={[
        "rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md",
        featured ? "ring-1 ring-sky-200" : "",
      ].join(" ")}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-lg font-semibold">{title}</div>
          <div className="mt-1 text-sm text-zinc-600">{price}</div>
        </div>

        {featured ? (
          <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-800">
            Featured
          </span>
        ) : null}
      </div>

      <ul className="mt-5 space-y-2 text-sm text-zinc-600">
        {items.map((it) => (
          <li key={it}>• {it}</li>
        ))}
      </ul>

      <a
        href="#contact"
        className={[
          "mt-6 inline-flex w-fit items-center justify-center rounded-xl px-4 py-2 text-sm font-semibold",
          featured
            ? "bg-sky-700 text-white hover:bg-sky-800"
            : "border border-zinc-300 hover:bg-zinc-50",
        ].join(" ")}
      >
        Demo form
      </a>
    </div>
  );
}

function ReviewCard({ quote, name, meta }: { quote: string; name: string; meta: string }) {
  return (
    <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
      <div className="text-sm leading-relaxed text-zinc-700">“{quote}”</div>
      <div className="mt-4 flex items-center justify-between text-sm">
        <span className="font-semibold text-zinc-900">{name}</span>
        <span className="text-zinc-500">{meta}</span>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium">{label}</span>
      {children}
    </label>
  );
}

/* ---------------- Lightbox ---------------- */

function Lightbox({
  openIndex,
  images,
  onClose,
  onPrev,
  onNext,
}: {
  openIndex: number | null;
  images: { src: string; label: string }[];
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  React.useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (openIndex === null) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openIndex, onClose, onPrev, onNext]);

  if (openIndex === null) return null;
  const img = images[openIndex];

  return (
    <div className="fixed inset-0 z-[60]">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div className="w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl">
          <div className="flex items-center justify-between border-b px-4 py-3">
            <div className="text-sm font-semibold text-zinc-800">{img.label}</div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border px-3 py-1 text-sm hover:bg-zinc-50"
            >
              Close
            </button>
          </div>

          <div className="relative bg-zinc-100">
            <img src={img.src} alt={img.label} className="max-h-[75vh] w-full object-contain" />

            <button
              type="button"
              onClick={onPrev}
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-xl bg-white/90 px-3 py-2 text-sm shadow-sm hover:bg-white"
            >
              ←
            </button>
            <button
              type="button"
              onClick={onNext}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-xl bg-white/90 px-3 py-2 text-sm shadow-sm hover:bg-white"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Sticky CTA ---------------- */

function MobileStickyCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-zinc-200 bg-white/90 p-3 backdrop-blur md:hidden">
      <a
        href="#contact"
        className="block w-full rounded-xl bg-sky-700 px-4 py-3 text-center text-sm font-semibold text-white shadow-sm hover:bg-sky-800"
      >
        Open demo quote form
      </a>
    </div>
  );
}