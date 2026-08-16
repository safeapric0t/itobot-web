import { motion } from "motion/react";

import { Badge } from "@/components/ui/badge";
import { useTranslations } from "@/i18n/I18nProvider";

export function JoinUs() {
  const { messages } = useTranslations();
  const joinPage = messages.joinPage;

  return (
    <section className="bg-background pb-24 pt-28 md:pt-32">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto mb-10 max-w-3xl text-center"
        >
          <Badge className="mb-5 bg-primary text-primary-foreground">
            {joinPage.badge}
          </Badge>
          <h1 className="mb-6 font-heading text-4xl font-bold leading-none sm:text-5xl md:text-7xl">
            {joinPage.title}{" "}
            <span className="text-primary">{joinPage.highlight}</span>
          </h1>
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg md:text-xl">
            {joinPage.description}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-primary/15 bg-gradient-to-br from-secondary/55 via-background to-secondary/20 p-3 shadow-[0_20px_60px_rgba(8,22,58,0.35)] sm:p-4"
        >
          <iframe
            src="https://docs.google.com/forms/d/e/1FAIpQLScWsl7UvbRif2k6XIg52r7seGluzOwgQPxbzdMVbWyGnKcXFA/viewform?embedded=true"
            title={joinPage.iframeTitle}
            className="min-h-[75vh] w-full rounded-[1.5rem] bg-background"
            style={{ border: 0 }}
          >
            Loading...
          </iframe>
        </motion.div>
      </div>
    </section>
  );
}
