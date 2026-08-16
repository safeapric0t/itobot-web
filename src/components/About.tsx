import { Award, Globe, Heart, Zap } from "lucide-react";
import { motion } from "motion/react";

import { Card, CardContent } from "@/components/ui/card";
import { useTranslations } from "@/i18n/I18nProvider";

const statIcons = [Zap, Award, Globe, Heart] as const;

export function About() {
  const { messages } = useTranslations();
  const teamSection = messages.about.team;
  const frcSection = messages.about.frc;
  const stats = teamSection.stats ?? [];

  return (
    <div className="bg-background">
      <section id="about-section" className="border-b border-white/5 py-24">
        <div className="container mx-auto px-4">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="mb-8 text-4xl font-heading font-bold md:text-5xl">
                {teamSection.title}{" "}
                <span className="text-primary">{teamSection.highlight}</span>
              </h2>

              <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
                {teamSection.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-12 grid grid-cols-2 gap-4">
                {stats.map((stat, index) => {
                  const Icon = statIcons[index] ?? Zap;

                  return (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card className="border-primary/10 bg-secondary/10 transition-colors hover:border-primary/30">
                        <CardContent className="flex flex-col items-center p-6 text-center">
                          <Icon className="mb-4 h-8 w-8 text-primary" />
                          <div className="mb-1 text-3xl font-bold">{stat.value}</div>
                          <div className="text-xs uppercase tracking-widest text-muted-foreground">
                            {stat.label}
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-primary/20">
                <img
                  src="/assets/images/gallery-images/team2.jpg"
                  alt={teamSection.imageAlt}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 -z-10 h-64 w-64 rounded-full bg-primary/10 blur-[80px]" />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="bg-secondary/20 py-24">
        <div className="container mx-auto px-4">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="order-2 lg:order-1"
            >
              <div className="aspect-[16/9] overflow-hidden rounded-2xl border border-primary/20">
                <img
                  src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=1200"
                  alt={frcSection.imageAlt}
                  className="h-full w-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="order-1 lg:order-2"
            >
              <h2 className="mb-8 text-4xl font-heading font-bold md:text-5xl">
                {frcSection.title}{" "}
                <span className="text-primary">{frcSection.highlight}</span>
              </h2>

              <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
                {frcSection.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
