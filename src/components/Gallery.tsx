import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

import { useTranslations } from "@/i18n/I18nProvider";

export function Gallery() {
  const { messages } = useTranslations();
  const gallery = messages.gallery;
  const images = gallery.images.filter(
    (image) => !image.src.toLowerCase().includes("-ai"),
  );
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(
    null,
  );
  const selectedImage =
    selectedImageIndex === null ? null : images[selectedImageIndex];

  useEffect(() => {
    if (selectedImageIndex === null) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedImageIndex(null);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        setSelectedImageIndex((current) =>
          current === null ? null : (current + 1) % images.length,
        );
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        setSelectedImageIndex((current) =>
          current === null
            ? null
            : (current - 1 + images.length) % images.length,
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedImageIndex, images.length]);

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
              className="overflow-hidden rounded-2xl border border-primary/12 bg-secondary/20"
            >
              <button
                type="button"
                onClick={() => setSelectedImageIndex(index)}
                aria-label={image.title}
                className="group block w-full cursor-zoom-in text-left outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  loading={index < 6 ? "eager" : "lazy"}
                />
              </button>
            </motion.figure>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedImage ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            onClick={() => setSelectedImageIndex(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selectedImage?.title}
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 24 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative flex h-[92vh] max-h-[92vh] w-full max-w-[1100px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a0a]/98 shadow-2xl md:h-[78vh] md:flex-row"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedImageIndex(null)}
                aria-label={gallery.closePreview}
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:border-primary hover:bg-primary"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative flex h-[55vh] shrink-0 items-center justify-center overflow-hidden bg-black md:h-auto md:w-[62%]">
                <img
                  src={selectedImage?.src}
                  alt={selectedImage?.alt ?? ""}
                  className="h-full w-full object-contain"
                />
                <button
                  type="button"
                  onClick={() =>
                    setSelectedImageIndex((current) =>
                      current === null
                        ? null
                        : (current - 1 + images.length) % images.length,
                    )
                  }
                  aria-label={gallery.previousImage}
                  className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/55 text-white transition-colors hover:border-primary hover:bg-primary sm:left-4"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedImageIndex((current) =>
                      current === null ? null : (current + 1) % images.length,
                    )
                  }
                  aria-label={gallery.nextImage}
                  className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/55 text-white transition-colors hover:border-primary hover:bg-primary sm:right-4"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
              <div className="min-h-0 flex-1 overflow-y-auto p-6 sm:p-8 md:p-10">
                <p className="mb-2 text-sm font-bold uppercase tracking-widest text-primary">
                  {gallery.badge}
                </p>
                <h2 className="mb-5 font-heading text-2xl font-bold sm:text-3xl">
                  {selectedImage?.title}
                </h2>
                <p className="mb-6 text-base leading-relaxed text-muted-foreground">
                  {selectedImage?.alt}
                </p>
                <span className="inline-flex rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                  {gallery.categories.find(
                    (category) => category.id === selectedImage?.category,
                  )?.label ?? selectedImage?.category}
                </span>
                <p className="mt-8 text-sm text-muted-foreground">
                  {(selectedImageIndex ?? 0) + 1}
                  {" / "}
                  {images.length}
                </p>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
