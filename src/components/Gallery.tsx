import { Camera, Images } from "lucide-react";
import { motion } from "motion/react";

import { Badge } from "@/components/ui/badge";
import { useTranslations } from "@/i18n/I18nProvider";

const sizeClasses = {
  sm: "md:row-span-1",
  md: "md:row-span-2",
  lg: "md:row-span-2 xl:col-span-2",
  wide: "md:row-span-2 md:col-span-2",
  tall: "md:row-span-3",
} as const;

export function Gallery() {
  const { messages } = useTranslations();
  const gallery = messages.gallery;

  const featuredImage = gallery.images[0];

  return (
    <section className="bg-background pb-24 pt-28 md:pt-32">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="overflow-hidden rounded-[2rem] border border-primary/15 bg-gradient-to-br from-secondary/55 via-background to-secondary/20 p-6 shadow-[0_20px_60px_rgba(8,22,58,0.35)] sm:p-8 md:p-10">
              <Badge className="mb-5 bg-primary text-primary-foreground">
                {gallery.badge}
              </Badge>
              <h1 className="mb-6 font-heading text-4xl font-bold leading-none sm:text-5xl md:text-7xl">
                {gallery.title}{" "}
                <span className="text-primary">{gallery.highlight}</span>
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg md:text-xl">
                {gallery.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {gallery.categories.map((category) => (
                  <a
                    key={category.id}
                    href={`#${category.id}`}
                    className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/8 px-4 py-2 text-sm font-medium text-blue-50 transition-colors hover:border-primary/40 hover:bg-primary/14"
                  >
                    <Camera className="h-4 w-4 text-primary" />
                    {category.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[2rem] border border-primary/15 bg-secondary/30 p-3 shadow-[0_20px_60px_rgba(8,22,58,0.25)]">
              <img
                src={featuredImage.src}
                alt={featuredImage.alt}
                className="h-full min-h-[320px] w-full rounded-[1.5rem] object-cover"
              />
              <div className="absolute inset-x-6 bottom-6 rounded-[1.5rem] border border-white/10 bg-background/78 p-5 backdrop-blur-md">
                <p className="mb-2 text-xs uppercase tracking-[0.24em] text-primary">
                  {gallery.featuredLabel}
                </p>
                <h2 className="mb-2 font-heading text-2xl font-bold">
                  {gallery.featuredTitle}
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {gallery.featuredDescription}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="space-y-16">
          {gallery.categories.map((category, sectionIndex) => {
            const categoryImages = gallery.images.filter(
              (image) => image.category === category.id,
            );

            return (
              <motion.section
                key={category.id}
                id={category.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: sectionIndex * 0.08 }}
              >
                <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                  <div>
                    <p className="mb-2 inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-primary">
                      <Images className="h-4 w-4" />
                      {category.label}
                    </p>
                    <h2 className="font-heading text-3xl font-bold md:text-4xl">
                      {category.label}
                    </h2>
                  </div>
                  <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-right">
                    {category.description}
                  </p>
                </div>

                <div className="grid auto-rows-[180px] gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {categoryImages.map((image, index) => (
                    <motion.article
                      key={image.src}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.04 }}
                      className={`group relative overflow-hidden rounded-[1.75rem] border border-primary/12 bg-secondary/25 ${sizeClasses[image.size]}`}
                    >
                      <img
                        src={image.src}
                        alt={image.alt}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </motion.article>
                  ))}
                </div>
              </motion.section>
            );
          })}
        </div>
      </div>
    </section>
  );
}
