import { motion } from "motion/react";
import { Card, CardContent } from "@/components/ui/card";
import { Linkedin, Mail } from "lucide-react";

const teamCategories = [
  {
    title: "MENTORS",
    members: [
      {
        name: "Metin",
        role: "Lead Mentor",
        image: "/assets/images/uyeler/metin_men.jpg",
      },
      {
        name: "Özgür",
        role: "Lead Mentor",
        image: "/assets/images/uyeler/ozgur_men.jpg",
      },
      {
        name: "Oguzcan",
        role: "Mekanik Mentor",
        image: "/assets/images/uyeler/oguzcan_men.jpg",
      },
      {
        name: "Necati",
        role: "Yazılım Mentor",
        image: "/assets/images/uyeler/necati_men.jpg",
      },
      {
        name: "Furkan",
        role: "PR Mentor",
        image: "/assets/images/uyeler/furkan_men.jpg",
      },
      {
        name: "Saliha",
        role: "PR MENTOR",
        image: "/assets/images/uyeler/saliha_men.jpg",
      },
    ],
  },
  {
    title: "SOFTWARE (YAZILIM)",
    members: [
      {
        name: "Yahya",
        role: "Yazılım kaptanı",
        image: "/assets/images/uyeler/yahya_yaz.jpg",
      },
      {
        name: "Hamza",
        role: "Yazılım Geliştirici",
        image: "/assets/images/uyeler/hamza.jpg",
      },
      {
        name: "Işık",
        role: "Yazılım Geliştirici",
        image: "/assets/images/uyeler/isik_yaz.jpg",
      },
      {
        name: "Kağan",
        role: "Yazılım Geliştirici",
        image: "/assets/images/uyeler/kagan_yaz.jpg",
      },
      {
        name: "Alp",
        role: "Yazılım Geliştirici",
        image: "/assets/images/uyeler/alp_yaz.jpg",
      },
      {
        name: "Kaan",
        role: "Yazılım Geliştirici",
        image: "/assets/images/uyeler/kaan_yaz.jpeg",
      },
    ],
  },
  {
    title: "MECHANICAL (MEKANİK)",
    members: [
      {
        name: "Samet",
        role: "Takım Kaptanı",
        image: "/assets/images/uyeler/samet_mek.jpg",
      },
      {
        name: "Efe",
        role: "Teknisyen",
        image: "/assets/images/uyeler/efe_mek.jpg",
      },
      {
        name: "Akin",
        role: "Teknisyen",
        image: "/assets/images/uyeler/akin_mek.jpg",
      },
      {
        name: "Kayra",
        role: "Teknisyen",
        image: "/assets/images/uyeler/kayra_mek.jpg",
      },
      {
        name: "Mehmet",
        role: "Teknisyen",
        image: "/assets/images/uyeler/mehmet_mek.jpg",
      },
      {
        name: "Bora",
        role: "Teknisyen",
        image: "/assets/images/uyeler/bora_mek.jpg",
      },
      {
        name: "Bartu",
        role: "Teknisyen",
        image: "/assets/images/uyeler/bartu_mek.jpg",
      },
    ],
  },
  {
    title: "PR & MEDIA",
    members: [
      {
        name: "Mina",
        role: "PR",
        image: "/assets/images/uyeler/mina_pr.jpg",
      },
      {
        name: "Zilan",
        role: "PR",
        image: "/assets/images/uyeler/zilan_pr.jpg",
      },
      {
        name: "Ecesu",
        role: "PR",
        image: "/assets/images/uyeler/ecesu_pr.jpg",
      },
      {
        name: "Esra",
        role: "PR",
        image: "/assets/images/uyeler/esra_pr.jpg",
      },
      {
        name: "Sevde",
        role: "PR",
        image: "/assets/images/uyeler/sevde_pr.jpg",
      },
      {
        name: "Zeynep",
        role: "PR",
        image: "/assets/images/uyeler/zeynep_g_pr.jpg",
      },
      {
        name: "Elif",
        role: "PR",
        image: "/assets/images/uyeler/elif_pr.jpg",
      },
      {
        name: "PR 8",
        role: "Media",
        image: "/assets/images/uyeler/elif_pr.jpg",
      },
      {
        name: "PR 9",
        role: "Media",
        image: "/assets/images/uyeler/elif_pr.jpg",
      },
      {
        name: "PR 10",
        role: "Media",
        image: "https://i.pravatar.cc/300?u=p10",
      },
    ],
  },
];

export function TeamGrid() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-3">
            OUR <span className="text-primary">TEAM</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-4" />
          <p className="text-muted-foreground max-w-xl mx-auto text-sm">
            The dedicated students and mentors behind ITOBOT 6038, organized by
            departments.
          </p>
        </div>

        <div className="space-y-20">
          {teamCategories.map((category, catIndex) => (
            <div key={category.title}>
              <div className="flex items-center gap-4 mb-8">
                <h3 className="text-xl font-bold tracking-widest text-primary whitespace-nowrap">
                  {category.title}
                </h3>
                <div className="h-px bg-white/10 w-full" />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
                {category.members.map((member, index) => (
                  <motion.div
                    key={member.name}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Card className="group overflow-hidden bg-secondary/10 border-white/5 hover:border-primary/30 transition-all duration-300">
                      <CardContent className="p-0">
                        <div className="relative aspect-square overflow-hidden">
                          <img
                            src={member.image}
                            alt={member.name}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="p-3 text-center">
                          <h4 className="text-sm font-bold text-white truncate">
                            {member.name}
                          </h4>
                          <p className="mt-2 inline-flex items-center justify-center rounded-full border border-primary/40 bg-primary/12 px-3 py-1 text-xs uppercase tracking-[0.18em] text-blue-100 font-semibold shadow-sm">
                            {member.role}
                          </p>

                          <div className="flex justify-center gap-3 mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <Linkedin className="w-3.5 h-3.5 cursor-pointer hover:text-primary transition-colors" />
                            <Mail className="w-3.5 h-3.5 cursor-pointer hover:text-primary transition-colors" />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
