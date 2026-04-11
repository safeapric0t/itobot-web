import { motion } from "motion/react";
import { Card, CardContent } from "@/components/ui/card";
import { Award, Zap, Globe, Heart } from "lucide-react";

const stats = [
  { label: "Years Active", value: "9+", icon: Zap },
  { label: "Awards Won", value: "15+", icon: Award },
  { label: "Team Members", value: "40+", icon: Globe },
  { label: "Sponsors", value: "20+", icon: Heart },
];

export function About() {
  return (
    <div className="bg-background">
      {/* About ITOBOT Section */}
      <section id="about-section" className="py-24 border-b border-white/5">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-heading font-bold mb-8">
                ABOUT <span className="text-primary">ITOBOT</span>
              </h2>
              <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
                <p>
                  Founded in 2015, Team 6038 (ITOBOT) is the official robotics team of Istanbul Technical University Mesleki ve Teknik Anadolu Lisesi. We are a community of young innovators dedicated to exploring the frontiers of engineering and technology.
                </p>
                <p>
                  Over the years, ITOBOT has grown from a small group of enthusiasts into a powerhouse of creativity and technical excellence. Our journey is defined by late nights in the lab, rigorous testing, and a relentless pursuit of improvement. We don't just build robots; we build the future leaders of the STEM world.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-12">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="bg-secondary/10 border-primary/10 hover:border-primary/30 transition-colors">
                      <CardContent className="p-6 flex flex-col items-center text-center">
                        <stat.icon className="w-8 h-8 text-primary mb-4" />
                        <div className="text-3xl font-bold mb-1">{stat.value}</div>
                        <div className="text-xs uppercase tracking-widest text-muted-foreground">{stat.label}</div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-primary/20">
                <img
                  src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=1200"
                  alt="Team working"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-primary/10 rounded-full blur-[80px] -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* About FRC Section */}
      <section className="py-24 bg-secondary/20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="order-2 lg:order-1"
            >
              <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-primary/20">
                <img
                  src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=1200"
                  alt="FRC Competition"
                  className="w-full h-full object-cover"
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
              <h2 className="text-4xl md:text-5xl font-heading font-bold mb-8">
                ABOUT <span className="text-primary">FRC</span>
              </h2>
              <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
                <p>
                  The FIRST Robotics Competition (FRC) is an international high school robotics competition. Each year, teams of high school students, coaches, and mentors work during a six-week period to build robots that weigh up to 125 pounds (57 kg).
                </p>
                <p>
                  FRC combines the excitement of sport with the rigors of science and technology. Under strict rules, limited resources, and an intense six-week time limit, teams are challenged to raise funds, design a team "brand," hone teamwork skills, and build and program industrial-size robots to play a difficult field game against like-minded competitors.
                </p>
                <p>
                  It’s as close to real-world engineering as a student can get. Volunteer professional mentors lend their time and talents to guide each team.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
