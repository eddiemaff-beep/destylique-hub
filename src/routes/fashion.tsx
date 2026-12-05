import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ContactGrid, DivisionHeader, SiteFooter } from "@/components/site/chrome";
import { PhotoSlider } from "@/components/site/photo-slider";
import {
  fashionCollections,
  fashionConsultText,
  fashionContact,
  fashionHeadline,
  fashionWhatsApp,
  whatsappLink,
  type FashionPiece,
} from "@/content/site";

const consultHref = whatsappLink(fashionWhatsApp, fashionConsultText);

export const Route = createFileRoute("/fashion")({
  head: () => ({
    meta: [
      { title: "Fashion Beyond Imagination — DEstylique" },
      {
        name: "description",
        content:
          "DEstylique Fashion Studio: bespoke tailoring, luxury couture, ready-to-wear, eyewear, and curated global accessories.",
      },
    ],
  }),
  component: FashionPage,
});

function FashionPage() {
  const [open, setOpen] = useState<FashionPiece | null>(null);
  const [activeTab, setActiveTab] = useState("all");

  const visibleCollections =
    activeTab === "all"
      ? fashionCollections
      : fashionCollections.filter((c) => c.id === activeTab);

  return (
    <main className="min-h-svh bg-fashion-bg text-fashion-fg">
      <DivisionHeader
        division="fashion"
        links={[
          { href: "#accessories", label: "Eyewear & Acc." },
          { href: "#ready", label: "Ready-to-wear" },
          { href: "#tailoring", label: "Tailoring" },
          { href: "#couture", label: "Couture" },
          { href: "#consultation", label: "Consultation" },
        ]}
        siblingTo="/realestate"
        siblingLabel="Homes"
      />

      <section className="mx-auto grid max-w-6xl items-end gap-10 px-5 py-12 md:grid-cols-12 md:px-6 md:py-20">
        <div className="md:col-span-5">
          <p className="text-xs tracking-widest text-fashion-muted uppercase">
            DEstylique Fashion Studio
          </p>
          <h1 className="mt-4 font-display text-display">{fashionHeadline}</h1>
          <p className="mt-6 max-w-md text-lead text-fashion-muted">
            Bespoke tailoring, couture, ready-to-wear, and curated eyewear and accessories in Lagos and worldwide.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#accessories"
              className="press inline-flex h-11 items-center bg-gold px-5 text-sm font-medium text-ink"
            >
              Shop Edit
            </a>
            <a
              href={consultHref}
              target="_blank"
              rel="noopener noreferrer"
              className="press inline-flex h-11 items-center border border-gold px-5 text-sm text-gold"
            >
              Book a consultation
            </a>
          </div>
        </div>
        <div className="overflow-hidden md:col-span-7">
          <img
            src="/images/fashion-noir.jpg"
            alt="Black silk column gown in the DEstylique studio"
            className="aspect-[4/5] w-full object-cover object-top md:aspect-[5/4]"
          />
        </div>
      </section>

      <section className="border-y border-fashion-line">
        <div className="mx-auto max-w-6xl px-5 py-6 md:px-6">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("all")}
              className={
                activeTab === "all"
                  ? "press bg-gold px-4 py-2 text-xs font-medium tracking-wider text-ink uppercase"
                  : "press border border-fashion-line px-4 py-2 text-xs tracking-wider text-fashion-muted uppercase"
              }
            >
              All Edits
            </button>
            {fashionCollections.map((collection) => (
              <button
                key={collection.id}
                type="button"
                onClick={() => setActiveTab(collection.id)}
                className={
                  activeTab === collection.id
                    ? "press bg-gold px-4 py-2 text-xs font-medium tracking-wider text-ink uppercase"
                    : "press border border-fashion-line px-4 py-2 text-xs tracking-wider text-fashion-muted uppercase"
                }
              >
                {collection.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      {visibleCollections.map((collection) => (
        <section
          key={collection.id}
          id={collection.id}
          className="border-b border-fashion-line"
        >
          <div className="mx-auto max-w-6xl px-5 py-16 md:px-6 md:py-24">
            <p className="text-xs tracking-widest text-fashion-muted uppercase">Collection</p>
            <div className="mt-3 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <h2 className="font-display text-title">{collection.title}</h2>
              <p className="max-w-md text-sm text-fashion-muted">{collection.text}</p>
            </div>
            <ul className="mt-10 grid gap-4 sm:grid-cols-3">
              {collection.pieces.map((piece) => (
                <li key={`${collection.id}-${piece.title}`}>
                  <article className="relative overflow-hidden border border-fashion-line">
                    <PhotoSlider
                      images={piece.images}
                      alt={piece.alt}
                      tone="fashion"
                      marks="top"
                      frameClass="aspect-[3/4] w-full object-cover object-top"
                    />
                    {piece.badge ? (
                      <span className="pointer-events-none absolute top-3 left-3 bg-ink/80 px-2.5 py-1 text-[10px] tracking-widest text-gold uppercase">
                        {piece.badge}
                      </span>
                    ) : null}
                    <span className="scrim-fashion pointer-events-none absolute inset-0" />
                    <button
                      type="button"
                      onClick={() => setOpen(piece)}
                      className="absolute inset-x-0 bottom-0 p-4 text-left"
                    >
                      <span className="block font-display text-2xl">{piece.title}</span>
                      {piece.price ? (
                        <span className="mt-1 block text-xs font-medium tracking-wider text-gold uppercase">
                          {piece.price}
                        </span>
                      ) : null}
                      <span className="mt-1 block text-xs text-fashion-muted">{piece.detail}</span>
                    </button>
                  </article>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <section id="consultation" className="border-b border-fashion-line">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 md:grid-cols-12 md:px-6 md:py-24">
          <div className="md:col-span-5">
            <p className="text-xs tracking-widest text-fashion-muted uppercase">Consultation</p>
            <h2 className="mt-3 font-display text-title">Book the atelier.</h2>
            <p className="mt-4 text-fashion-muted">
              Bespoke fittings, bulk styling, and personal shopping are arranged directly on WhatsApp,{" "}
              {fashionContact.phone}.
            </p>
          </div>
          <div className="flex items-end md:col-span-7">
            <a
              href={consultHref}
              target="_blank"
              rel="noopener noreferrer"
              className="press inline-flex h-11 items-center border border-gold px-5 text-sm text-gold"
            >
              Book a luxury consultation
            </a>
          </div>
        </div>
      </section>

      <section id="contact">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-6 md:py-20">
          <h2 className="font-display text-title">The atelier</h2>
          <div className="mt-10">
            <ContactGrid division="fashion" />
          </div>
        </div>
      </section>

      <SiteFooter division="fashion" />
      {open ? <PieceSheet piece={open} onClose={() => setOpen(null)} /> : null}
    </main>
  );
}

function PieceSheet({ piece, onClose }: { piece: FashionPiece; onClose: () => void }) {
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [piece.title, onClose]);

  const fallbackText =
    "Hi DEstylique Studio, I am interested in " +
    piece.title +
    (piece.price ? " (" + piece.price + ")" : "") +
    ".";

  const primaryHref = piece.buyUrl
    ? piece.buyUrl
    : whatsappLink(fashionWhatsApp, piece.whatsappText || fallbackText);

  const defaultLabel =
    piece.fulfillment === "affiliate"
      ? "Shop via Partner Store"
      : piece.fulfillment === "bespoke"
        ? "Book a consultation"
        : "Order on WhatsApp";

  const primaryLabel = piece.ctaLabel || defaultLabel;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <button
        type="button"
        className="absolute inset-0 bg-ink/70"
        aria-label="Close look"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="piece-title"
        className="sheet relative flex h-full w-full max-w-md flex-col bg-fashion-surface text-fashion-fg"
      >
        <PhotoSlider
          images={piece.images}
          alt={piece.alt}
          tone="fashion"
          frameClass="h-[42vh] w-full object-cover object-top"
        />
        <div className="flex min-h-0 flex-1 flex-col gap-3 p-5">
          {piece.badge ? (
            <span className="self-start border border-gold px-2.5 py-0.5 text-[10px] tracking-widest text-gold uppercase">
              {piece.badge}
            </span>
          ) : null}
          <h2 id="piece-title" className="font-display text-title">
            {piece.title}
          </h2>
          {piece.price ? <p className="text-base font-medium text-gold">{piece.price}</p> : null}
          <p className="text-sm text-fashion-muted">{piece.detail}</p>

          {piece.fulfillment === "affiliate" ? (
            <p className="mt-1 text-xs text-fashion-muted">
              Curated by DEstylique. Checkout securely on our official partner store.
            </p>
          ) : null}

          {piece.fulfillment === "pre-order" ? (
            <p className="mt-1 text-xs text-fashion-muted">
              Available on pre-order (10 to 14 business days delivery to Lagos and worldwide).
            </p>
          ) : null}

          <div className="mt-auto flex flex-col gap-2 pt-4">
            <a
              href={primaryHref}
              target="_blank"
              rel="noopener noreferrer"
              className="press inline-flex h-11 items-center justify-center bg-gold text-sm font-medium text-ink"
            >
              {primaryLabel}
            </a>
            {piece.buyUrl ? (
              <a
                href={whatsappLink(
                  fashionWhatsApp,
                  "Hi DEstylique Studio, I have a question about " + piece.title + ".",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="press inline-flex h-10 items-center justify-center border border-fashion-line text-xs text-fashion-fg"
              >
                Ask Concierge on WhatsApp
              </a>
            ) : null}
            <button type="button" onClick={onClose} className="press h-10 text-sm text-fashion-muted">
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}