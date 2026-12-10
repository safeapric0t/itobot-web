import { useTranslations } from "@/i18n/I18nProvider";

export function Sponsors() {
  const { messages } = useTranslations();
  const sponsors = messages.sponsors.items;

  return (
    <section className="relative overflow-hidden bg-background py-20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(76,91,255,0.10),transparent_38%)]" />
      <div className="container relative mx-auto px-4">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-primary">
            ITOBOT 6038
          </p>
          <h2 className="mb-4 font-hero text-3xl font-bold italic uppercase tracking-widest sm:text-4xl">
          {messages.sponsors.title}
          </h2>
          <p className="leading-relaxed text-muted-foreground">{messages.sponsors.description}</p>
        </div>

        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {sponsors.map((sponsor, index) => (
            <div
              key={`${sponsor.name}-${index}`}
              className="group flex min-h-36 items-center justify-center rounded-2xl border border-primary/10 bg-card/60 p-6 shadow-lg shadow-primary/5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:bg-primary/5"
            >
              <img
                src={sponsor.logo}
                alt={sponsor.name}
                className="max-h-24 max-w-full object-contain grayscale-[20%] transition duration-300 group-hover:grayscale-0"
                referrerPolicy="no-referrer"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
