import { motion } from "motion/react";

import { useTranslations } from "@/i18n/I18nProvider";

export function Gallery() {
  const { messages } = useTranslations();
  const gallery = messages.gallery;
  const images = gallery.images.filter(
    (image) => !image.src.toLowerCase().includes("-ai"),
  );

  return (
    <section className="bg-background pb-24 pt-28 md:pt-32">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto mb-12 max-w-3xl text-center"
        >
          <p className="mb-3 text-sm font-medium uppercase text-primary">
            {gallery.badge}
          </p>
          <h1 className="mb-5 font-hero text-2xl font-bold italic leading-tight sm:text-3xl md:text-4xl lg:text-5xl">
            {gallery.title}{" "}
            <span className="text-primary">{gallery.highlight}</span>
          </h1>
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
            {gallery.description}
          </p>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((image, index) => (
            <motion.figure
              key={image.src}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.03 }}
              className="overflow-hidden border border-border bg-secondary/20"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="aspect-[4/3] w-full object-cover"
                loading={index < 6 ? "eager" : "lazy"}
              />
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
