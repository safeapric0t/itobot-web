import { ArrowDown, ArrowRight, ExternalLink, Flag, Lightbulb, Settings2, Code2, Trophy, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { buttonVariants } from "@/components/ui/Button";
import { useTranslations } from "@/i18n/I18nProvider";
import { appRoutes } from "@/i18n/routes";

const officialProgram = "https://www.firstinspires.org/programs/frc/";
const officialTeam = "https://frc-events.firstinspires.org/team/6038";
const officialResults = "https://frc-events.firstinspires.org/2025/team/6038";

export function Frc() {
  const { locale, localizedPath, messages } = useTranslations();
  const text = (tr: string, en: string) => locale === "tr" ? tr : en;
  const steps = [
    { icon: Lightbulb, title: text("Oyunu anla", "Understand the game"), body: text("Sezon, yeni oyunun ve kuralların açıklanmasıyla başlar. Takım; saha görevlerini, puanlamayı ve güvenlik gerekliliklerini inceleyerek hangi görevleri nasıl yerine getireceğine karar verir.", "The season begins with a new game and its rules. Teams study field tasks, scoring and safety requirements to decide what their robot should do.") },
    { icon: Settings2, title: text("Tasarla ve üret", "Design and build"), body: text("Fikirler çizimlere ve prototiplere dönüşür. Şasi, hareket sistemi ve görev mekanizmaları; üretilebilirlik, dayanıklılık ve bakım kolaylığı birlikte düşünülerek geliştirilir.", "Ideas become drawings and prototypes. The chassis, drivetrain and task mechanisms are developed with fabrication, durability and maintenance in mind.") },
    { icon: Code2, title: text("Programla ve test et", "Program and test"), body: text("Elektronik ve yazılım robotu çalışır bir sisteme dönüştürür. Sürücü kontrolleri ve otonom hareketler denenir; testlerdeki gözlemler mekanik ve yazılım iyileştirmelerine yön verir.", "Electronics and software turn the robot into a working system. Driver controls and autonomous actions are tested, and observations guide mechanical and software improvements.") },
    { icon: Flag, title: text("Sahaya hazırlan", "Prepare for the field"), body: text("Robotun yanında sürücü ekibi, maç stratejisi ve pit düzeni de hazırlanır. Takımlar teknik kontrolleri tamamlar, maçlar arasında bakım yapar ve ittifak ortaklarıyla oyun planı kurar.", "Driver practice, match strategy and pit organization develop alongside the robot. Teams complete inspection, maintain the robot between matches and plan with alliance partners.") },
  ];
  const heading = "font-heading text-2xl font-bold leading-tight sm:text-3xl md:text-4xl";
  const copy = "text-base leading-8 text-muted-foreground";
  const label = "mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-blue-400";
  const gallery = messages.gallery.images.filter(image => image.category === "competition" && !image.src.includes("-ai")).slice(0,3);

  return <article className="bg-background pb-20 pt-28 md:pt-32">
    <div className="container mx-auto max-w-6xl px-4 sm:px-6">
      <header className="overflow-hidden rounded-3xl border border-primary/20 bg-card/60">
        <div className="grid items-center lg:grid-cols-[1.15fr_1fr]">
          <div className="p-7 sm:p-10 lg:py-14">
            <p className={label}>FIRST Robotics Competition</p>
            <h1 className="mb-5 font-hero text-4xl font-bold italic leading-tight sm:text-5xl">FRC <span className="text-blue-400">{text("NEDİR?", "EXPLAINED")}</span></h1>
            <p className="mb-4 text-lg leading-8 text-foreground">{text("Lise öğrencilerinin tasarladığı robotlar, birlikte çözülen gerçek mühendislik problemleri.", "Student-built robots. Real engineering problems solved together.")}</p>
            <p className={copy}>{text("FIRST Robotics Competition, lise öğrencilerinin mentor rehberliğinde robot tasarlayıp ürettiği ve programladığı uluslararası bir robotik programıdır. Takımlar her sezon açıklanan yeni oyuna hazırlanır; robotlarını turnuvalarda ittifaklar halinde sahaya çıkarır.", "FIRST Robotics Competition is an international robotics program where high school students design, build and program robots with guidance from mentors. Teams prepare for a new game each season and compete in alliances at events.")}</p>
            <a href="#frc-process" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-400">{text("Süreç nasıl işliyor?", "How does it work?")}<ArrowDown size={16}/></a>
          </div>
          <figure className="relative h-full min-h-72">
            <img src="/assets/images/gallery-images/game.jpg" alt={text("İTOBOT arşivinden FRC yarışma sahası", "FRC competition field from the ITOBOT archive")} className="absolute inset-0 h-full w-full object-cover"/>
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent px-6 pb-5 pt-16 text-xs text-white/80">{text("İTOBOT takım arşivi · FRC sahası", "ITOBOT team archive · FRC field")}</figcaption>
          </figure>
        </div>
        <div className="grid border-t border-primary/15 sm:grid-cols-3">
          {[
            [text("Kimler katılır?", "Who takes part?"), text("Lise öğrencileri ve onlara rehberlik eden mentorlar.", "High school students supported by adult mentors.")],
            [text("Ne geliştirilir?", "What do teams build?"), text("Oyunun görevlerine uygun, takımın tasarlayıp programladığı bir robot.", "A team-designed and programmed robot built for the game’s tasks.")],
            [text("Nasıl yarışılır?", "How do teams compete?"), text("Sahada üç takımlı iki ittifak karşılaşır; iş birliği maç stratejisinin parçasıdır.", "Two three-team alliances meet on the field; cooperation shapes match strategy.")],
          ].map(([title,body])=><div key={title} className="border-b border-primary/10 p-6 sm:border-b-0 sm:border-r last:border-0"><h2 className="mb-2 text-sm font-bold">{title}</h2><p className="text-sm leading-7 text-muted-foreground">{body}</p></div>)}
        </div>
      </header>

      <section id="frc-process" aria-labelledby="frc-process-title" className="scroll-mt-28 py-16 md:py-20">
        <p className={label}>01 / {text("FİKİRDEN ROBOTA", "FROM IDEA TO ROBOT")}</p>
        <h2 id="frc-process-title" className={heading}>{text("Bir sezon nasıl ilerler?", "How does a season unfold?")}</h2>
        <p className={`${copy} mt-4 max-w-3xl`}>{text("FRC’de hazır bir çözümü uygulamak yerine bir problemi ekip olarak ele alırsınız. Tasarım, üretim ve test birbirini izleyen tek seferlik adımlar değildir; takım öğrendikçe robot da gelişir.", "FRC challenges teams to solve a problem together. Design, fabrication and testing form an iterative process: as the team learns, the robot improves.")}</p>
        <ol className="mt-9 grid gap-4 md:grid-cols-2">{steps.map(({icon:Icon,title,body},i)=><li key={title} className="rounded-2xl border border-primary/15 bg-card/40 p-6"><div className="mb-4 flex items-center justify-between"><Icon className="h-6 w-6 text-blue-400" aria-hidden="true"/><span className="font-heading text-sm text-muted-foreground">0{i+1}</span></div><h3 className="mb-3 text-xl font-bold">{title}</h3><p className={copy}>{body}</p></li>)}</ol>
      </section>

      <section aria-labelledby="frc-event-title" className="grid gap-8 border-y border-primary/15 py-12 lg:grid-cols-[.8fr_1.2fr]">
        <div><p className={label}>02 / {text("TURNUVA DENEYİMİ", "THE EVENT EXPERIENCE")}</p><h2 id="frc-event-title" className={heading}>{text("Sahada yarış, birlikte öğren.", "Compete on the field. Learn together.")}</h2><p className={`${copy} mt-5`}>{text("Turnuvalarda robot performansı kadar hazırlık, iletişim ve değişen koşullara uyum da önem kazanır. Takımlar bir maçta birlikte yarıştıkları ekiple başka bir maçta karşı karşıya gelebilir.", "Preparation, communication and adaptation matter alongside robot performance. Teams may compete alongside one another in one match and face each other in another.")}</p></div>
        <div className="space-y-6">{[
          [text("Otonom ve sürücü kontrolü", "Autonomous and driver control"), text("Maçın otonom bölümünde robot önceden programlanan hareketleri uygular. Ardından sürücüler kontrolü devralır. Görevler, puanlama ve teknik sınırlar sezonun oyun kılavuzunda tanımlanır.", "Robots execute programmed actions during autonomous play before drivers take control. Tasks, scoring and technical limits are defined in each season’s game manual.")],
          [text("Sıralamadan elemelere", "From qualifications to playoffs"), text("Sıralama maçlarında farklı ortaklarla oynanır. İttifak seçiminin ardından eleme aşamasına geçilir. Başarılı bir ittifak, robotların birbirini tamamlayan yeteneklerini ortak bir plana dönüştürür.", "Qualification matches pair teams with different partners. Alliance selection leads into playoffs, where complementary robot capabilities become a shared game plan.")],
          [text("Rekabetin yanında saygı", "Respect alongside competition"), text("FIRST’ün Gracious Professionalism yaklaşımı; kaliteli iş üretirken başkalarına saygı göstermeyi ve topluluğa katkıda bulunmayı teşvik eder. Bilgi paylaşmak ve başka bir takıma yardım etmek bu kültürün parçasıdır.", "FIRST’s Gracious Professionalism encourages quality work, respect for others and contributions to the community. Sharing knowledge and helping another team are part of that culture.")],
        ].map(([title,body])=><div key={title}><h3 className="mb-2 text-lg font-bold">{title}</h3><p className={copy}>{body}</p></div>)}</div>
      </section>

      <section aria-labelledby="frc-outcomes-title" className="py-16">
        <p className={label}>03 / {text("SÜRECİN SONUNDA", "WHAT TEAMS TAKE AWAY")}</p><h2 id="frc-outcomes-title" className={heading}>{text("Ortaya yalnızca bir robot çıkmaz.", "The result goes beyond a robot.")}</h2>
        <div className="mt-7 grid gap-6 md:grid-cols-3">{[
          [Settings2,text("Mühendislik deneyimi", "Engineering experience"),text("Bir fikri tasarlamak, üretmek, test etmek ve bulgularla iyileştirmek; teknik bilgiyi uygulamaya dönüştürür.", "Designing, building, testing and improving with evidence turn technical knowledge into practical experience.")],
          [Users,text("Takım ve sorumluluk", "Teamwork and responsibility"),text("İş planı oluşturmak, bütçeyi yönetmek, destekçilerle iletişim kurmak ve kararları birlikte almak sürecin ayrılmaz parçalarıdır.", "Planning work, managing budgets, communicating with supporters and making decisions together are integral to the process.")],
          [Trophy,text("Performans ve takdir", "Performance and recognition"),text("Saha sonuçlarının yanında robotun mühendisliği, takımın toplumsal etkisi ve örnek liderlik de farklı ödüllerle değerlendirilir.", "Beyond match results, awards recognize robot engineering, community impact and exemplary leadership.")],
        ].map(([Icon,title,body])=>{const OutcomeIcon=Icon as typeof Trophy;return <div key={title as string} className="border-l-2 border-blue-400/40 pl-5"><OutcomeIcon className="mb-4 h-6 w-6 text-blue-400" aria-hidden="true"/><h3 className="mb-2 text-lg font-bold">{title as string}</h3><p className={copy}>{body as string}</p></div>})}</div>
      </section>

      <section aria-labelledby="frc-itobot-title" className="overflow-hidden rounded-3xl border border-primary/20 bg-card/55">
        <div className="grid lg:grid-cols-2"><figure className="relative min-h-80"><img src="/assets/images/gallery-images/mainfoto.jpg" alt={text("İTOBOT 6038 takımı robotu ve ödülleriyle", "ITOBOT 6038 with their robot and awards")} loading="lazy" className="absolute inset-0 h-full w-full object-cover"/></figure><div className="p-7 sm:p-10"><p className={label}>04 / {text("BU YOLCULUKTA BİZ", "OUR PLACE IN THIS JOURNEY")}</p><h2 id="frc-itobot-title" className={heading}>İTOBOT <span className="text-blue-400">6038</span></h2><p className={`${copy} mt-5`}>{messages.about.team.paragraphs[0]}</p><p className={`${copy} mt-4`}>{text("FRC’deki ilk sezonumuz 2016. İstanbul Ticaret Odası Mesleki ve Teknik Anadolu Lisesi bünyesinde; mekanik, elektronik, yazılım ve iletişim çalışmalarını aynı takım hedefinde buluşturuyoruz. Mentorlarımızın rehberliğinde sorumluluk alıyor, robotlarımızı birlikte geliştiriyoruz.", "Our first FRC season was 2016. Based at İstanbul Ticaret Odası Vocational and Technical Anatolian High School, we bring mechanics, electronics, software and outreach together under a shared goal. Guided by mentors, we take responsibility and develop our robots together.")}</p></div></div>
        <div className="border-t border-primary/15 p-7 sm:p-10"><h3 className="mb-6 text-xl font-bold">{text("Yolculuğumuzdan kilometre taşları", "Milestones from our journey")}</h3><div className="grid gap-6 md:grid-cols-3">{[
          ["2016",text("İlk FRC sezonu", "First FRC season"),text("Wisconsin Regional ile uluslararası FRC sahasına ilk adım.", "Our first step onto the international FRC field at Wisconsin Regional.")],
          ["2017", "FIRST Championship",text("Houston’da Turing alt bölümünde yarışma deneyimi.", "Competing in the Turing subdivision in Houston.")],
          ["2025", "Marmara Regional",text("Regional Winners ve Quality Award. Mentorümüz Metin Kaya’ya Woodie Flowers Finalist Award.", "Regional Winners and Quality Award. Mentor Metin Kaya received the Woodie Flowers Finalist Award.")],
        ].map(([year,title,body])=><div key={year}><p className="mb-3 font-heading text-3xl font-bold text-blue-400">{year}</p><h4 className="mb-2 font-bold">{title}</h4><p className="text-sm leading-7 text-muted-foreground">{body}</p></div>)}</div><a href={officialResults} target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-2 text-sm text-blue-400">{text("FIRST resmi sonuç kaydı", "Official FIRST results")}<ExternalLink size={14}/></a></div>
      </section>

      <section aria-labelledby="frc-gallery-heading" className="pt-16"><div className="mb-7 flex flex-wrap items-center justify-between gap-4"><h2 id="frc-gallery-heading" className="font-heading text-2xl font-bold">{text("Takım arşivinden saha anları", "Field moments from our archive")}</h2><Link to={localizedPath(appRoutes.gallery)} className="inline-flex items-center gap-2 text-sm text-blue-400">{messages.navbar.links.gallery}<ArrowRight size={16}/></Link></div><div className="grid gap-4 sm:grid-cols-3">{gallery.map(image=><figure key={image.src} className="overflow-hidden rounded-xl border border-primary/15"><img src={image.src} alt={image.alt} loading="lazy" className="aspect-[4/3] w-full object-cover"/><figcaption className="px-4 py-3 text-sm text-muted-foreground">{image.title}</figcaption></figure>)}</div></section>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-5 rounded-2xl border border-primary/20 bg-card/50 p-6"><div><h2 className="mb-2 text-xl font-bold">{text("Bu deneyimin bir parçası ol.", "Be part of the experience.")}</h2><p className="text-sm text-muted-foreground">{text("Üretmek, öğrenmek ve birlikte gelişmek için İTOBOT’a katıl.", "Join ITOBOT to build, learn and grow together.")}</p></div><Link to={localizedPath(appRoutes.join)} className={buttonVariants()}>{messages.navbar.join}<ArrowRight size={16}/></Link></div>
      <aside aria-label={text("Kaynaklar", "Sources")} className="mt-8 border-t border-primary/15 pt-5 text-xs leading-7 text-muted-foreground"><p className="font-semibold">{text("Bilgi kaynakları", "Information sources")}</p><div className="flex flex-wrap gap-x-5"><a href={officialProgram} target="_blank" rel="noreferrer" className="underline underline-offset-4">FIRST · FRC</a><a href="https://firstfrc.blob.core.windows.net/frc2026/Manual/HTML/2026GameManual.htm" target="_blank" rel="noreferrer" className="underline underline-offset-4">{text("2026 oyun kılavuzu", "2026 game manual")}</a><a href={officialTeam} target="_blank" rel="noreferrer" className="underline underline-offset-4">FIRST · Team 6038</a></div></aside>
    </div>
  </article>;
}
