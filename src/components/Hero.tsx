import { motion } from "motion/react";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Play } from "lucide-react";

export function Hero() {
  const handleLearnMore = () => {
    document.getElementById("about-section")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden pt-24 md:pt-20">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 -left-24 h-72 w-72 rounded-full bg-primary/10 blur-[100px] md:-left-20 md:h-96 md:w-96 md:blur-[120px]" />
        <div className="absolute bottom-1/4 -right-24 h-72 w-72 rounded-full bg-primary/5 blur-[100px] md:-right-20 md:h-96 md:w-96 md:blur-[120px]" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
      </div>

      <div className="container relative z-10 mx-auto px-4">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-primary sm:text-xs"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              FRC Team 6038
            </motion.div>
            <h1 className="mb-6 font-heading text-4xl font-bold leading-none sm:text-5xl md:text-7xl lg:text-8xl">
              ENGINEERING <br />
              <span className="text-primary">THE FUTURE</span>
            </h1>
            <p className="mx-auto mb-8 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg lg:mx-0">
              We are ITOBOT, a FIRST Robotics Competition team dedicated to
              inspiring the next generation of engineers, scientists, and
              leaders through hands-on robotics.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
              <Button
                size="lg"
                className="h-11 w-full gap-2 bg-primary text-primary-foreground hover:bg-primary/90 sm:w-auto"
                onClick={handleLearnMore}
              >
                Learn More <ArrowRight className="w-4 h-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-11 w-full gap-2 border-primary/20 hover:bg-primary/10 sm:w-auto"
                onClick={() =>
                  window.open(
                    "https://drive.google.com/file/d/10JCDNkPpgIrHBAMOAN-uOk3pulR_YDNN/view?usp=sharing",
                    "_blank",
                    "noopener,noreferrer"
                  )
                }
              >
                <Play className="w-4 h-4 fill-current" /> Watch Video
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
                src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=1200"
                alt="Robot"
                className="h-auto w-full"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
            </div>

            <div className="absolute -top-3 -right-3 h-14 w-14 border-r-2 border-t-2 border-primary/40 sm:-top-4 sm:-right-4 sm:h-20 sm:w-20 md:-top-6 md:-right-6 md:h-24 md:w-24" />
            <div className="absolute -bottom-3 -left-3 h-14 w-14 border-b-2 border-l-2 border-primary/40 sm:-bottom-4 sm:-left-4 sm:h-20 sm:w-20 md:-bottom-6 md:-left-6 md:h-24 md:w-24" />
          </motion.div>
        </div>
      </div>

    </section>
  );
}
