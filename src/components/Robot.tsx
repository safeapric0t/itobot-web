import { motion } from "motion/react";
import { Cpu, Zap, Target, Shield, Settings, Activity } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const specs = [
  { title: "Drive Train", value: "6-Wheel West Coast Drive", icon: Settings },
  { title: "Control System", value: "NI roboRIO 2.0", icon: Cpu },
  { title: "Motors", value: "8x Falcon 500", icon: Zap },
  { title: "Sensors", value: "Limelight 2+, Pigeon 2.0", icon: Activity },
  { title: "Weight", value: "120 lbs (Max)", icon: Shield },
  { title: "Speed", value: "16 ft/s", icon: Target },
];

export function Robot() {
  return (
    <section className="py-24 bg-background pt-32">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge className="bg-primary text-primary-foreground mb-4">Season 2024</Badge>
          <h2 className="text-5xl md:text-7xl font-heading font-bold mb-6">THE <span className="text-primary">ROBOT</span></h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Engineering excellence in every component. Meet our latest creation designed for high-speed competition.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          <div className="lg:col-span-2 relative rounded-2xl overflow-hidden border border-primary/20 group">
            <img
              src="https://images.unsplash.com/photo-1531746790731-6c087fecd05a?auto=format&fit=crop&q=80&w=1200"
              alt="Robot Detail"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80" />
            <div className="absolute bottom-8 left-8">
              <h3 className="text-3xl font-bold mb-2">Project "Titan"</h3>
              <p className="text-primary font-medium">Built for Crescendo 2024</p>
            </div>
          </div>

          <div className="grid gap-4">
            {specs.map((spec, i) => (
              <motion.div
                key={spec.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="bg-secondary/20 border-primary/5 hover:border-primary/20 transition-all">
                  <CardContent className="p-4 flex items-center gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <spec.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-widest text-muted-foreground">{spec.title}</div>
                      <div className="font-bold">{spec.value}</div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-heading font-bold mb-6 underline decoration-primary decoration-4 underline-offset-8">Technical Features</h3>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <div className="mt-1 w-2 h-2 rounded-full bg-primary shrink-0" />
                <div>
                  <h4 className="font-bold mb-1">Advanced Vision Tracking</h4>
                  <p className="text-muted-foreground">Utilizing Limelight 2+ for real-time target acquisition and automated scoring alignment.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="mt-1 w-2 h-2 rounded-full bg-primary shrink-0" />
                <div>
                  <h4 className="font-bold mb-1">Custom Swerve Drive</h4>
                  <p className="text-muted-foreground">Highly maneuverable 4-module swerve drive system for unparalleled field agility.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="mt-1 w-2 h-2 rounded-full bg-primary shrink-0" />
                <div>
                  <h4 className="font-bold mb-1">Modular Intake System</h4>
                  <p className="text-muted-foreground">Quick-swap intake modules designed for rapid game piece acquisition from any angle.</p>
                </div>
              </li>
            </ul>
          </motion.div>
          
          <div className="aspect-video rounded-2xl overflow-hidden border border-primary/20">
            <img
              src="https://images.unsplash.com/photo-1561557944-6e7860d1a7eb?auto=format&fit=crop&q=80&w=1200"
              alt="Workshop"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
