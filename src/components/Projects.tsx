import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { useTranslations } from "@/i18n/I18nProvider";

const projectImages = [
  { src: "/assets/images/sponsors/34.png", alt: "Project 1" },
  { src: "/assets/images/sponsors/35.png", alt: "Project 2" },
  { src: "/assets/images/sponsors/36.png", alt: "Project 3" },
  { src: "/assets/images/sponsors/37.png", alt: "Project 4" },
  { src: "/assets/images/sponsors/38.png", alt: "Project 5" },
  { src: "/assets/images/sponsors/39.png", alt: "Project 6" },
];

const loremTexts: Record<string, { tr: string; en: string }> = {
  "34.png": {
    tr: "Geleceği sadece teknolojiyle değil, etik değerlerle ve insanla inşa ediyoruz. Bizler yalnızca mühendisler yetiştirmiyoruz; toplumsal farkındalığı yüksek, sosyal sorumluluk sahibi yenilikçiler yetiştiriyoruz. Çünkü inanıyoruz ki STEM disiplini yalnızca teknik beceriler kazanmaktan öte; vicdan, empati ve toplumsal sorumluluk inşa etmektir. Hassas Adımlar projemizi tam da bu anlayışla hayata geçirdik.\n\nBu vizyon doğrultusunda, teknoloji ile sosyal sorumluluk bilincini aynı potada eriterek çevremize ve toplumumuza dokunan somut adımlar attık.\n\nKurumsal şirketlerle kurduğumuz güçlü iş birlikleri sayesinde 7 farklı okulda geniş çaplı e-atık toplama kampanyaları düzenledik. Elektronik atıkların geri dönüşümünü sağlayarak geri dönüşüm farkındalığını arttırırken, bu çalışmalardan elde edilen gelirle 53 öğrencimize eğitim bursu kaynağı oluşturduk ve çevre farkındalığını doğrudan eğitime katkıya dönüştürdük.\n\nToplumsal bağlarımızı güçlendirme hedefimiz doğrultusunda huzurevlerini ziyaret ederek büyüklerimizle bir araya geldik; onların tecrübelerini dinleyip paylaşımlarda bulunarak kuşaklar arası köprüleri güçlendirdik.\n\nEtkimizi yalnızca insan odaklı çalışmalarla sınırlamayıp hayvan barınaklarına yönelik destek ve bağış kampanyaları düzenleyerek yaşam alanlarımızı paylaştığımız can dostlarımızın da yanında olduk.\n\nTeknoloji ile sosyal sorumluluğu harmanladığımız tüm bu projelerle ortaya koyduğumuz gibi; STEM sadece teknik bir alan değil, etik ve insani bir yolculuktur. Hassas Adımlar ile bilimin gücünü vicdanla birleştirerek hem çevremizde hem de dokunduğumuz yaşamlar üzerinde kalıcı izler bırakmaya devam ediyoruz.",
    en: "We build the future not only with technology but with ethical values and humanity. We do not just train engineers; we raise innovators with high social awareness and responsibility. Because we believe STEM is more than technical skills; it is about building conscience, empathy and social responsibility. We brought our Hassas Adimlar project to life with this understanding.\n\nWith this vision, we took concrete steps touching our environment and society by merging technology with social responsibility.\n\nThrough strong partnerships with corporate companies, we organized large-scale e-waste collection campaigns in 7 different schools. While ensuring recycling of electronic waste, we created scholarship resources for 53 students from the proceeds.\n\nTo strengthen our social bonds, we visited nursing homes and came together with our elders, building bridges between generations.\n\nWe also stood by our animal friends by organizing support and donation campaigns for animal shelters.\n\nAs shown in all these projects, STEM is not just a technical field but an ethical and human journey. With Hassas Adimlar, we continue to leave lasting marks by combining science with conscience.",
  },
  "35.png": {
    tr: "Bizler, robotik ve STEM alanlarının her öğrencinin ulaşabileceği fırsatlar olması gerektiğine inanıyoruz. Bu düşünceden yola çıkarak hayata geçirdiğimiz Bir Robot, Bir Okul projesiyle, teknolojiye erişim imkanları daha kısıtlı olan okulları ziyaret ederek öğrencileri robotik dünyasıyla tanıştırmayı amaçladık.\n\nProje kapsamında dört farklı okulu ziyaret ederek yaklaşık 800 öğrenciye ulaştık. Birçok öğrenci için bu ziyaretler, bir yarışma robotunu ilk kez yakından görmek ve FIRST kültürüyle tanışmak anlamına geliyordu. Robotlarımızı tanıtırken yalnızca teknik detaylardan bahsetmedik; bir takımın nasıl çalıştığını, karşılaşılan zorlukları nasıl aştığını ve bir fikrin nasıl gerçeğe dönüştüğünü de paylaştık.\n\nEtkinlikler sırasında öğrencilerin merakla sorduğu sorular, robotu çalışırken gördüklerindeki heyecanları ve teknolojiye karşı gösterdikleri ilgi bizler için oldukça değerliydi. Kimi öğrenciler ilk kez mühendislik kavramlarıyla tanışırken, kimileri de gelecekte kendi robotlarını yapmak istediklerini söyledi. Bu anlar, projenin ne kadar anlamlı olduğunu bize bir kez daha gösterdi.\n\nBir Robot, Bir Okul projesi sayesinde yalnızca robotlarımızı değil, FIRST kültürünü de öğrencilerle buluşturduk. Takım çalışmasının, problem çözmenin, yaratıcılığın ve bilimi günlük hayatın bir parçası haline getirmenin önemini anlattık. Her ziyaretimizde öğrencilerin gözlerindeki merak ve öğrenme isteği, daha fazla öğrenciye ulaşmak için bize motivasyon verdi.\n\nITOBOT 6038 olarak, gençlerin teknolojiyle tanışması için fırsatlar yaratmaya ve geleceğin mühendislerine ilham vermeye devam ediyoruz.",
    en: "We believe robotics and STEM should be opportunities every student can reach. With this vision, we launched our One Robot, One School project, visiting schools with limited technology access to introduce students to robotics.\n\nWe visited four different schools and reached around 800 students. For many students, these visits meant seeing a competition robot up close for the first time and meeting FIRST culture. We shared not only technical details but how a team works and how an idea becomes reality.\n\nThe curious questions, the excitement when they saw the robot running and their interest in technology were very valuable for us. Some met engineering concepts for the first time, others said they want to build their own robots in the future.\n\nThrough this project we brought not only our robots but also the inspiring FIRST culture to students. We explained teamwork, problem solving and creativity.\n\nAs ITOBOT 6038, we keep creating opportunities for youth to meet technology and inspiring future engineers.",
  },
  "36.png": {
    tr: "Son yıllarda farklı okullarda seminerler, atölyeler ve uygulamalı etkinlikler düzenleyerek 2.000'den fazla öğrenciye doğrudan ulaştık.\n\nProblem çözme çalışmaları, takım simülasyonları, tasarım odaklı düşünme etkinlikleri ve robotik uygulamalar sayesinde öğrencilerin teknolojiyle doğrudan etkileşim kurmasını sağladık.\n\nÖzellikle ortaokul ve lise çağındaki öğrencilere odaklandık; çünkü bu dönem, merakın, özgüvenin ve geleceğe dair hayallerin şekillendiği en önemli dönemlerden biridir.",
    en: "In recent years, we directly reached over 2,000 students through seminars, workshops and hands-on activities in various schools.\n\nThrough problem-solving exercises, team simulations and robotics applications, we enabled students to interact directly with technology.\n\nWe focused especially on middle and high school students, as this is where curiosity and dreams take shape.",
  },
  "37.png": {
    tr: "Küresel araştırmalar, sosyoekonomik koşulların öğrencilerin STEM alanlarına erişimini önemli ölçüde etkilediğini göstermektedir. Birçok öğrenci teknolojiyle erken yaşta tanışma fırsatı bulurken, bazıları bu imkânlara hiç erişememektedir. Biz de yalnızca yarışmalara katılan bir robotik takımı olmanın ötesine geçerek, teknolojinin ulaşamadığı öğrencilere ulaşmayı ve fırsat eşitsizliklerini azaltmayı hedefledik. Engellerimizi Değil Hayallerimizi Büyütelim projemiz, tam olarak bu anlayışla doğdu.\n\nSon yıllarda farklı okullarda seminerler, atölyeler ve uygulamalı etkinlikler düzenleyerek 2.000'den fazla öğrenciye doğrudan ulaştık. Problem çözme çalışmaları, takım simülasyonları, tasarım odaklı düşünme etkinlikleri ve robotik uygulamalar sayesinde öğrencilerin teknolojiyle doğrudan etkileşim kurmasını sağladık. Özellikle ortaokul ve lise çağındaki öğrencilere odaklandık; çünkü bu dönem, merakın, özgüvenin ve geleceğe dair hayallerin şekillendiği en önemli dönemlerden biridir. Bu yaşlarda verilen küçük bir ilhamın bile bir öğrencinin eğitim ve kariyer yolculuğunu değiştirebileceğine inanıyoruz.\n\nProjemizin önemli hedeflerinden biri, kadınların mühendislik ve teknoloji alanlarında daha güçlü şekilde temsil edilmesine katkı sağlamaktır. Dünya genelinde kadınların STEM alanlarındaki temsilinin hâlâ yeterli seviyede olmaması nedeniyle harekete geçtik ve özellikle Kız İmam Hatip liselerindeki öğrencileri atölyelerimize davet ettik. 200'den fazla öğrenciye uygulamalı robotik deneyimi sunarak mühendislik, mekanik, yazılım ve teknoloji alanlarını yakından tanımalarına fırsat verdik. Takımımızdaki kadın üyeler ise yalnızca etkinliklere katılan kişiler değil, aynı zamanda teknik süreçleri yönlendiren liderlerdir. Mekanik ve yazılım ekiplerinde kritik kararlar alıyor, projelerin geliştirilmesinde aktif rol üstleniyor ve genç öğrencilere rol model oluyorlar. Bizim için FIRST Like a Girl yalnızca bir slogan değil, günlük çalışma kültürümüzün doğal bir parçasıdır.\n\nKapsayıcılık anlayışımız yalnızca cinsiyet eşitliğiyle sınırlı değildir. Engelli bireylerin de teknolojiye, robotik eğitimine ve STEM fırsatlarına eşit şekilde erişebilmesi gerektiğine inanıyoruz. Bu doğrultuda engelliler fuarlarında ve kapsayıcı robotik etkinliklerinde 200'den fazla fiziksel engelli bireye ulaştık. Ayrıca yeni sezon oyun kitapçığını görme engelli öğrencilerin de erişebilmesi için sesli podcast formatına dönüştürdük. Böylece bilgiye erişimin fiziksel veya görsel engeller nedeniyle sınırlanmaması için somut bir adım attık.\n\nEngellerimizi Değil Hayallerimizi Büyütelim projesi, yalnızca teknoloji öğretmeyi amaçlayan bir çalışma değildir. Bu proje; fırsat verildiğinde her öğrencinin üretebileceğini, öğrenebileceğini ve hayal edebileceğini göstermeyi amaçlamaktadır. Sosyoekonomik koşullar, cinsiyet veya fiziksel engellerin bir öğrencinin geleceğini belirlememesi gerektiğine inanıyoruz. Bu nedenle kapsayıcılığı projelerimize sonradan eklemiyor, projelerimizi kapsayıcılık anlayışıyla inşa ediyoruz.\n\nBizim için gerçek başarı yalnızca kazandığımız ödüller veya geliştirdiğimiz robotlar değildir. Gerçek başarı, teknolojiyle ilk kez tanışan bir öğrencinin gözlerindeki heyecan, mühendis olabileceğine inanmaya başlayan bir genç ve kendisi için erişilebilir hale getirilen bilgi sayesinde hayallerine bir adım daha yaklaşan bireydir. Çünkü inanıyoruz ki engellerimizi değil, hayallerimizi büyüttüğümüzde; teknolojiye erişim bir ayrıcalık olmaktan çıkar ve herkes için mümkün bir geleceğe dönüşür.",
    en: "Global research shows socioeconomic conditions significantly affect students access to STEM. While many students meet technology early, some never access these chances. We go beyond being just a competition team and aim to reach those students. Our project was born with this understanding.\n\nWe directly reached over 2,000 students through seminars, workshops and hands-on activities. We focused especially on middle and high school ages where curiosity and dreams take shape.\n\nOne key goal is stronger representation of women in engineering. We invited students to our workshops and gave over 200 students hands-on robotics experience. The women in our team are leaders directing technical processes.\n\nOur inclusivity is not limited to gender equality. We reached over 200 physically disabled individuals at fairs and inclusive events. We also turned the game manual into an audio podcast for visually impaired students.\n\nThis project shows every student can produce, learn and dream when given opportunity.\n\nFor us, real success is the excitement in a students eyes meeting technology for the first time. When we grow our dreams, technology access becomes a future possible for everyone.",
  },
  "38.png": {
    tr: "Bayrampaşa'da Kickoff Heyecanı Başlıyor\n\nKickoff Nedir?\n\nFRC Kickoff, FIRST Robotics Competition sezonunun resmi olarak başladığı gündür. Bu özel günde yeni sezonun teması, oyunu ve takımların karşılaşacağı görevler tüm FRC takımlarıyla paylaşılır.\n\nKickoff ile birlikte aylar sürecek tasarım, yazılım, üretim ve yarışma yolculuğu resmen başlar. Her yeni sezon, takımlar için yeni bir mücadele, yeni fikirler ve çözülmeyi bekleyen yepyeni bir problem anlamına gelir.\n\nBiz de bu heyecanı sizinle birlikte yaşamak istiyoruz. Bu yüzden Bayrampaşa'da bir FRC Kickoff etkinliği düzenliyoruz.\n\nITOBOT 6038 ve Perpa Larus 11818 olarak, FRC 2027 sezonunun başlangıcını Bayrampaşa'da hep birlikte karşılayacak olmanın büyük heyecanını yaşıyoruz.\n\nRobotik topluluğunu bir araya getirecek Bayrampaşa FRC Kickoff Etkinliği için hazırlıklarımız devam ederken, sezonun ilk anlarını öğrenciler, mentorlar, takımlar ve robotik dünyasına ilgi duyan herkesle paylaşmak için sabırsızlanıyoruz.\n\nSezonun oyununun açıklanacağı bu özel günde, FRC dünyasının en heyecan verici anlarından birini birlikte yaşayacağız. Yeni mücadeleyi ilk kez hep birlikte keşfedecek ve aylar boyunca sürecek yolculuğun başlangıcına tanıklık edeceğiz.\n\nBizim için Kickoff yalnızca yeni bir oyunun açıklanması anlamına gelmiyor. Kickoff; yeni fikirlerin doğduğu, büyük hedeflerin şekillenmeye başladığı, takımların bir araya geldiği ve aylar sürecek heyecan dolu sezonun ilk adımının atıldığı an demek.\n\nITOBOT 6038 ve Perpa Larus 11818 olarak bu heyecanı Bayrampaşa'ya taşımaktan ve FRC topluluğunu aynı çatı altında bir araya getirmekten büyük mutluluk duyuyoruz.\n\nÖğrencileri, mentorları, FRC takımlarını ve robotik dünyasına ilgi duyan herkesi bu özel günün bir parçası olmaya davet ediyoruz.",
    en: "Kickoff Excitement Begins in Bayrampasa\n\nWhat is Kickoff?\n\nFRC Kickoff is the day the FIRST Robotics Competition season officially begins. The new theme, game and challenges are shared with all teams.\n\nWith Kickoff, the months-long design, software, manufacturing and competition journey officially begins. Every new season means a new challenge and new ideas.\n\nWe want to experience this excitement with you. That is why we organize an FRC Kickoff event in Bayrampasa.\n\nAs ITOBOT 6038 and Perpa Larus 11818, we are excited to welcome the FRC 2027 season together.\n\nWe look forward to sharing the first moments of the season with students, mentors and everyone interested in robotics.\n\nOn this special day we will discover the new challenge together for the first time.\n\nFor us, Kickoff is where new ideas are born and big goals take shape.\n\nWe invite students, mentors, FRC teams and everyone interested to be part of this special day.",
  },
  "39.png": {
    tr: "Teknoloji ile sosyal sorumluluğu harmanladığımız tüm projelerde ortaya koyduğumuz gibi; STEM sadece teknik bir alan değil, etik ve insani bir yolculuktur.\n\nHassas Adımlar ile bilimin gücünü vicdanla birleştirerek hem çevremizde hem de dokunduğumuz yaşamlar üzerinde kalıcı izler bırakmaya devam ediyoruz.",
    en: "As shown in all our projects where we harmonize technology with social responsibility; STEM is not just a technical field, but an ethical and human journey.\n\nWith Hassas Adimlar, we continue to leave lasting marks by combining science with conscience.",
  },
};

export function Projects() {
  const { locale, messages } = useTranslations();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const activeText =
    locale === "tr"
      ? loremTexts[selectedImage?.split("/").pop() ?? ""]?.tr
      : loremTexts[selectedImage?.split("/").pop() ?? ""]?.en;

  const paragraphs = (activeText ?? "").split("\n\n").filter(Boolean);

  return (
    <section className="bg-background pb-24 pt-28 md:pt-32">
      <div className="container mx-auto px-4">
        <div className="grid items-start gap-12 lg:grid-cols-[0.58fr_1fr]">
          {/* Sol taraf - Başlık ve açıklama */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            className="sticky top-32"
          >
            <Badge className="mb-5 bg-primary text-primary-foreground">
              {messages.projects.badge}
            </Badge>
            <h1 className="mb-6 font-hero text-2xl font-bold italic leading-tight sm:text-3xl md:text-4xl lg:text-5xl">
              {messages.projects.title}{" "}
              <span className="text-primary">{messages.projects.highlight}</span>
            </h1>
            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg md:text-xl">
              {messages.projects.description}
            </p>
          </motion.div>

          {/* Sağ taraf - 2 sütunlu görsel grid'i */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {projectImages.map((image, index) => (
              <motion.button
                key={image.src}
                type="button"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                onClick={() => setSelectedImage(image.src)}
                className="group relative cursor-pointer overflow-hidden rounded-lg outline-none transition-transform duration-300 hover:scale-[1.03]"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="h-36 w-full object-cover sm:h-44 md:h-52"
                />
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Popup */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 24 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative flex h-[92vh] max-h-[92vh] w-full max-w-[1100px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a0a]/98 shadow-2xl md:h-[78vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedImage(null)}
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:border-primary hover:bg-primary"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="flex min-h-0 flex-1 flex-col md:flex-row">
                <div className="h-56 shrink-0 overflow-hidden sm:h-64 md:h-auto md:w-[42%]">
                  <img
                    src={selectedImage}
                    alt="Project detail"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex min-h-0 flex-1 flex-col overflow-y-auto p-6 sm:p-8 md:p-10 [scrollbar-width:thin]">
                  <span className="mb-2 text-sm font-bold uppercase tracking-widest text-primary">
                    {locale === "tr" ? "Proje Detayları" : "Project Details"}
                  </span>
                  <h2 className="mb-5 font-heading text-2xl font-bold sm:text-3xl">
                    {locale === "tr" ? "Bu Proje Hakkında" : "About This Project"}
                  </h2>
                  <div>
                    {paragraphs.map((para, i) => (
                      <p
                        key={i}
                        className="mb-4 break-words text-[15px] leading-[1.9] text-muted-foreground last:mb-0 sm:text-base"
                      >
                        {para}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
