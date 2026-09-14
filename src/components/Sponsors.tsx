import { useTranslations } from "@/i18n/I18nProvider";

export function Sponsors() {
  const { messages } = useTranslations();
  const sponsors = messages.sponsors.items;
  const sponsorCards = sponsors.map((sponsor, index) => (
    <div
      key={`${sponsor.name}-${index}`}
      className="flex h-24 w-48 shrink-0 items-center justify-center rounded-xl border border-primary/5 bg-secondary/50 p-6 transition-colors hover:border-primary/20"
    >
      <img
        src={sponsor.logo}
        alt={sponsor.name}
        className="max-h-full max-w-full object-contain"
        referrerPolicy="no-referrer"
      />
    </div>
  ));

  return (
    <section className="overflow-hidden bg-background py-20">
      <div className="container mx-auto mb-12 px-4 text-center">
        <h2 className="mb-2 font-hero text-2xl font-bold italic uppercase tracking-widest">
          {messages.sponsors.title}
        </h2>
        <p className="text-muted-foreground">{messages.sponsors.description}</p>
      </div>

      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-background to-transparent" />

        <div className="flex w-max min-w-full items-center gap-12 marquee-track">
          <div className="flex shrink-0 items-center gap-12 whitespace-nowrap">
            {sponsorCards}
          </div>
          <div
            className="flex shrink-0 items-center gap-12 whitespace-nowrap"
            aria-hidden="true"
          >
            {sponsorCards}
          </div>
        </div>
      </div>
    </section>
  );
}
