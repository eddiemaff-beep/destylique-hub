{piece.badge}

) : null}

{piece.title}

{piece.price ? {piece.price} : null}
{piece.detail}
{piece.fulfillment === "affiliate" ? (
Curated by DEstylique. Checkout securely on our official partner store.
) : piece.fulfillment === "pre-order" ? (
Available on pre-order (10 to 14 business days delivery to Lagos and worldwide).
) : null}
{primaryLabel}

{piece.buyUrl ? (
<a
href={whatsappLink(
fashionWhatsApp,
Hi DEstylique Studio, I have a question about ${piece.title}.,
)}
target="_blank"
rel="noopener noreferrer"
className="press inline-flex h-10 items-center justify-center border border-fashion-line text-xs text-fashion-fg"
>
Ask Concierge on WhatsApp

) : null}

Close





);
}