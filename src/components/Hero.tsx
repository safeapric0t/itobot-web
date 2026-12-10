import { ArrowRight, Play } from "lucide-react";
import { motion } from "motion/react";

import { Button } from "@/components/ui/Button";
import { useTranslations } from "@/i18n/I18nProvider";

export function Hero() {
  const { t, messages } = useTranslations();
  const competitions = messages.competitionMenu.items;

  const handleLearnMore = () => {
    document.getElementById("about-section")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden pt-24 md:pt-20">
      <div className="container relative z-10 mx-auto px-4">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
<h1 className="mb-6 font-hero text-3xl font-bold italic leading-tight sm:text-4xl md:text-5xl lg:text-6xl">
              {t("hero.title.lineOne")} <br />
              <span className="text-primary">{t("hero.title.lineTwo")}</span>
            </h1>

            <p className="mx-auto mb-8 max-w-xl whitespace-pre-line text-base leading-relaxed text-muted-foreground sm:text-lg lg:mx-0">
              {t("hero.description")}
            </p>

            <div className="mx-auto mb-8 flex max-w-xl flex-wrap justify-center gap-2 lg:mx-0 lg:justify-start">
              {competitions.map((competition) => (
                <span
                  key={competition.id}
                  className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1.5 text-xs font-semibold text-primary sm:text-sm"
                >
                  {competition.title}
                </span>
              ))}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
              <Button
                size="lg"
                className="h-11 w-full gap-2 bg-primary text-primary-foreground hover:bg-primary/90 sm:w-auto"
                onClick={handleLearnMore}
              >
                {t("hero.learnMore")} <ArrowRight className="h-4 w-4" />
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="h-11 w-full gap-2 border-primary/20 hover:bg-primary/10 sm:w-auto"
                onClick={() =>
                  window.open(
                    "https://drive.google.com/file/d/10JCDNkPpgIrHBAMOAN-uOk3pulR_YDNN/view?usp=sharing",
                    "_blank",
                    "noopener,noreferrer",
                  )
                }
              >
                <Play className="h-4 w-4 fill-current" /> {t("hero.watchVideo")}
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative mx-auto w-full max-w-xl lg:max-w-none"
          >
            <div className="relative z-10 overflow-hidden rounded-2xl border border-primary/20 shadow-2xl shadow-primary/10">
              <img
                src="/assets/images/gallery-images/mainfoto.jpg"
                alt={t("hero.heroImageAlt")}
                className="h-auto w-full"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
