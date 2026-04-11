import { motion } from "motion/react";

const sponsors = [
  { name: "Milwaukee", logo: "/assets/images/sponsors/milwakuee.jpg" },
  {
    name: "CLK Moto Custom",
    logo: "/assets/images/sponsors/clkmotocustom.png",
  },
  {
    name: "İTO",
    logo: "/assets/images/sponsors/ito.jpeg",
  },
  {
    name: "Altay Cıvata",
    logo: "/assets/images/sponsors/altaycivata.png",
  },
  {
    name: "Nural",
    logo: "/assets/images/sponsors/nuralpano.png",
  },
];

export function Sponsors() {
  return (
    <section className="py-20 bg-background overflow-hidden">
      <div className="container mx-auto px-4 mb-12 text-center">
        <h2 className="text-3xl font-heading font-bold uppercase tracking-widest mb-2">
          Our <span className="text-primary">Sponsors</span>
        </h2>
        <p className="text-muted-foreground">
          We are grateful for the support of our amazing partners.
        </p>
      </div>

      <div className="relative flex overflow-x-hidden">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="flex whitespace-nowrap gap-12 items-center"
        >
          {[...sponsors, ...sponsors].map((sponsor, i) => (
            <div
              key={i}
              className="w-48 h-24 bg-secondary/50 rounded-xl flex items-center justify-center p-6 border border-primary/5 hover:border-primary/20 transition-colors"
            >
              <img
                src={sponsor.logo}
                alt={sponsor.name}
                className="max-w-full max-h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
