import { useCallback, useEffect, useMemo, useState } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { catalogue, type CatalogueItem } from "@/lib/catalogue";

const ALL = "all";

type ShownItem = CatalogueItem & { category: string };

const categoryFromHash = () => {
  if (typeof window === "undefined") return ALL; // rendering at build time
  const hash = decodeURIComponent(window.location.hash.replace(/^#/, ""));
  return catalogue.some((c) => c.slug === hash) ? hash : ALL;
};

const Catalogue = () => {
  const [active, setActive] = useState<string>(categoryFromHash);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useEffect(() => {
    document.title = "B2B Bag Catalogue: Corporate Gifting & Bulk Orders | OZO Bags";
    window.scrollTo(0, 0);
    const onHash = () => setActive(categoryFromHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const selectCategory = (slug: string) => {
    setActive(slug);
    const url = slug === ALL ? window.location.pathname : `#${slug}`;
    window.history.replaceState(null, "", url);
  };

  const items: ShownItem[] = useMemo(
    () =>
      catalogue
        .filter((c) => active === ALL || c.slug === active)
        .flatMap((c) => c.items.map((item) => ({ ...item, category: c.name }))),
    [active],
  );

  const total = catalogue.reduce((n, c) => n + c.items.length, 0);

  const step = useCallback(
    (delta: number) =>
      setOpenIndex((i) => (i === null ? i : (i + delta + items.length) % items.length)),
    [items.length],
  );

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openIndex, step]);

  const open = openIndex !== null ? items[openIndex] : null;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <header className="pt-28 md:pt-36 pb-8 md:pb-12 bg-muted/30">
        <div className="container px-4 text-center">
          <p className="text-sm md:text-base font-semibold tracking-widest uppercase text-accent mb-3">
            For businesses &amp; corporate orders
          </p>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-primary mb-3 md:mb-4">
            B2B Catalogue
          </h1>
          <p className="text-base md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Browse bags we manufacture for corporate gifting, teams and retail. Every design can be
            customised with your branding.
          </p>
        </div>
      </header>

      {catalogue.length > 0 && (
        <div className="sticky top-16 md:top-20 z-40 bg-background/95 backdrop-blur-md border-b border-border">
          <div className="container px-4">
            <div
              role="tablist"
              aria-label="Catalogue categories"
              className="flex gap-2 overflow-x-auto py-3 -mx-4 px-4 md:justify-center [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {[{ slug: ALL, name: "All", count: total }, ...catalogue.map((c) => ({ slug: c.slug, name: c.name, count: c.items.length }))].map(
                (c) => (
                  <button
                    key={c.slug}
                    role="tab"
                    aria-selected={active === c.slug}
                    onClick={() => selectCategory(c.slug)}
                    className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors border ${
                      active === c.slug
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-background text-foreground border-border hover:border-primary/50"
                    }`}
                  >
                    {c.name}
                    <span className={`ml-1.5 ${active === c.slug ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                      {c.count}
                    </span>
                  </button>
                ),
              )}
            </div>
          </div>
        </div>
      )}

      <main className="container px-4 py-8 md:py-12">
        {items.length === 0 ? (
          <p className="text-center text-muted-foreground py-16">
            New designs are being added. Contact us for our latest range.
          </p>
        ) : (
          <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
            {items.map((item, index) => (
              <li key={`${item.category}/${item.name}/${index}`}>
                <button
                  onClick={() => setOpenIndex(index)}
                  className="group block w-full text-left rounded-lg overflow-hidden bg-card border border-border shadow-sm hover:shadow-lg transition-shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <div className="aspect-square overflow-hidden bg-muted">
                    <img
                      src={item.thumb}
                      alt={item.name}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-3 md:p-4">
                    <p className="font-semibold text-sm md:text-base text-foreground leading-snug">{item.name}</p>
                    {active === ALL && (
                      <p className="text-xs md:text-sm text-muted-foreground mt-0.5">{item.category}</p>
                    )}
                  </div>
                </button>
              </li>
            ))}
          </ul>
        )}
      </main>

      <section className="bg-primary text-primary-foreground">
        <div className="container px-4 py-10 md:py-14 text-center">
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-3">Need bulk or custom-branded bags?</h2>
          <p className="text-primary-foreground/80 max-w-xl mx-auto mb-6">
            Tell us the design, quantity and branding you need and we will send you a quote.
          </p>
          <a href="/#contact">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-primary font-semibold">
              Request a Quote
            </Button>
          </a>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />

      <DialogPrimitive.Root open={open !== null} onOpenChange={(o) => !o && setOpenIndex(null)}>
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="fixed inset-0 z-[60] bg-black/90 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
          <DialogPrimitive.Content
            className="fixed inset-0 z-[60] flex flex-col items-center justify-center p-4 md:p-10 focus:outline-none"
            aria-describedby={undefined}
          >
            {open && (
              <>
                <DialogPrimitive.Title className="sr-only">{open.name}</DialogPrimitive.Title>
                <img
                  src={open.full}
                  alt={open.name}
                  className="max-h-[75vh] max-w-full object-contain rounded-md shadow-2xl"
                />
                <div className="mt-4 text-center text-white">
                  <p className="font-semibold text-lg">{open.name}</p>
                  <p className="text-sm text-white/60">
                    {open.category} · {openIndex! + 1} / {items.length}
                  </p>
                </div>
                {items.length > 1 && (
                  <>
                    <button
                      onClick={() => step(-1)}
                      aria-label="Previous bag"
                      className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 rounded-full bg-white/10 hover:bg-white/20 p-2 md:p-3 text-white"
                    >
                      <ChevronLeft className="h-6 w-6 md:h-8 md:w-8" />
                    </button>
                    <button
                      onClick={() => step(1)}
                      aria-label="Next bag"
                      className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 rounded-full bg-white/10 hover:bg-white/20 p-2 md:p-3 text-white"
                    >
                      <ChevronRight className="h-6 w-6 md:h-8 md:w-8" />
                    </button>
                  </>
                )}
                <DialogPrimitive.Close
                  aria-label="Close"
                  className="absolute right-3 top-3 md:right-6 md:top-6 rounded-full bg-white/10 hover:bg-white/20 p-2 text-white"
                >
                  <X className="h-6 w-6" />
                </DialogPrimitive.Close>
              </>
            )}
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    </div>
  );
};

export default Catalogue;
