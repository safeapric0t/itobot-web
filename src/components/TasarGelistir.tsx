import { ArrowDown, ArrowRight, CheckCircle2, Code2, ExternalLink, Lightbulb, Trophy, Wrench } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslations } from "@/i18n/I18nProvider";
import { appRoutes } from "@/i18n/routes";

const officialUrl = "https://istanbul.meb.gov.tr/meslek/competition-detail.php?id=20";
const processIcons = [Lightbulb, Wrench, Code2, CheckCircle2];

export function TasarGelistir() {
  const { messages, locale, localizedPath } = useTranslations();
  const page = messages.tasarGelistir;
  const text = (tr: string, en: string) => locale === "tr" ? tr : en;
  const copy = "text-base leading-8 text-muted-foreground";
  const label = "text-xs font-semibold uppercase tracking-[0.18em] text-blue-400";
  const heading = "font-heading text-2xl font-bold leading-tight sm:text-3xl md:text-4xl";

  return <article className="bg-background pb-20 pt-28 md:pt-32">
    <div className="container mx-auto max-w-6xl px-4 sm:px-6">
      <header className="border-b border-primary/20 pb-10 sm:pb-14">
        <p className={`${label} mb-6`}>{text("İSTANBUL İL MİLLÎ EĞİTİM MÜDÜRLÜĞÜ · ROBOT YARIŞMASI", "İSTANBUL PROVINCIAL DIRECTORATE OF NATIONAL EDUCATION · ROBOT COMPETITION")}</p>
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div><h1 className="font-hero text-4xl font-bold italic leading-tight sm:text-5xl">{text("TASARLA", "DESIGN")}<br/><span className="text-blue-400">{text("GELİŞTİR", "DEVELOP")}</span></h1><a href="#tg-about" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-blue-400">{text("Yarışmayı tanı", "Explore the competition")}<ArrowDown size={16}/></a></div>
          <div className="border-l-2 border-blue-400/40 pl-6"><p className="mb-4 text-lg leading-8 text-foreground">{text("Bir görevi anlamaktan, o görevi yapabilen bir robot geliştirmeye.", "From understanding a task to developing a robot that can perform it.")}</p><p className={copy}>{text("Tasarla Geliştir Robot Yarışması; öğrencilerin öğrendiklerini uygulamaya dönüştürmesini, ürün geliştirmesini ve deneyimlerini paylaşmasını amaçlayan bir organizasyondur. Tasarım ve üretim kadar birlikte problem çözme ve öğrenme de bu deneyimin parçasıdır.", "The Design & Develop Robot Competition encourages students to apply their knowledge, develop products and share experience. Collaborative problem-solving and learning are part of the experience alongside design and fabrication.")}</p></div>
        </div>
      </header>

      <section id="tg-about" aria-labelledby="tg-about-title" className="scroll-mt-28 grid gap-8 py-14 md:grid-cols-[.45fr_1fr] md:gap-14">
        <div><p className={`${label} mb-3`}>01 / {text("YARIŞMA", "THE COMPETITION")}</p><h2 id="tg-about-title" className={heading}>{text("Ne için tasarlıyoruz?", "What are we designing for?")}</h2></div>
        <div><p className={copy}>{text("İstanbul İl Millî Eğitim Müdürlüğü tarafından düzenlenen yarışma, ortaokul ve ortaöğretim öğrencilerini uygulamalı teknoloji üretimi etrafında buluşturur. Öğrencilerin bilimsel düşünme, özgün ürün geliştirme ve takım halinde çalışma becerilerini destekler.", "Organized by the İstanbul Provincial Directorate of National Education, the competition brings middle and high school students together through hands-on technology. It supports scientific thinking, original product development and teamwork.")}</p><p className={`${copy} mt-4`}>{text("Robotun yerine getireceği görevler, saha düzeni ve değerlendirme koşulları ilgili yarışmanın kılavuzunda açıklanır. Hazırlık sürecinde önce bu gereklilikler anlaşılır; mekanik tasarım, elektronik ve yazılım kararları buna göre şekillenir.", "The relevant competition guide defines robot tasks, field layout and evaluation conditions. Preparation starts with understanding those requirements, which then inform mechanics, electronics and software decisions.")}</p><a href={officialUrl} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm text-blue-400">{text("Resmi duyuru ve güncel kılavuz", "Official announcement and current guide")}<ExternalLink size={14}/></a></div>
      </section>

      <section aria-labelledby="tg-process-heading" className="rounded-2xl border border-primary/20 bg-card/40 p-6 sm:p-9">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-5"><div><p className={`${label} mb-3`}>02 / {text("GELİŞTİRME SÜRECİ", "THE DEVELOPMENT PROCESS")}</p><h2 id="tg-process-heading" className={heading}>{text("Görevden çalışan robota", "From task to working robot")}</h2></div><span className="text-sm text-muted-foreground">{text("Tasarla → Dene → İyileştir", "Design → Test → Improve")}</span></div>
        <ol className="relative space-y-0">{page.processSteps.map((step,i)=>{const Icon=processIcons[i]??CheckCircle2;return <li key={step.title} className="relative grid gap-3 border-t border-primary/15 py-7 first:border-t-0 sm:grid-cols-[3rem_1fr_1.4fr] sm:gap-6"><span className="flex h-10 w-10 items-center justify-center rounded-full border border-blue-400/30 bg-blue-400/5 text-sm font-semibold text-blue-400">0{i+1}</span><h3 className="flex items-start gap-3 pt-1 text-lg font-bold"><Icon className="mt-1 h-5 w-5 shrink-0 text-blue-400" aria-hidden="true"/>{step.title}</h3><p className={copy}>{step.description}</p></li>})}</ol>
        <p className="border-t border-primary/15 pt-5 text-sm leading-7 text-muted-foreground">{text("Her test bir sonraki tasarım kararını besler. Bir mekanizma değiştiğinde yazılımı, sürücü kullanımını ve robotun görev sırasını birlikte yeniden değerlendirmek gerekir.", "Each test informs the next design decision. A mechanism change may require revisiting software, driver controls and the robot’s task sequence together.")}</p>
      </section>

      <section aria-labelledby="tg-team-title" className="grid gap-8 py-16 md:grid-cols-[.45fr_1fr] md:gap-14">
        <div><p className={`${label} mb-3`}>03 / {text("İTOBOT’UN YAKLAŞIMI", "THE ITOBOT APPROACH")}</p><h2 id="tg-team-title" className={heading}>{text("Üreten takım: İTOBOT", "The team behind it: ITOBOT").split("\n").map(line=><span key={line} className="block">{line}</span>)}</h2></div>
        <div><p className={copy}>{page.description}</p><figure className="mt-7 overflow-hidden rounded-2xl border border-primary/20"><img src="/assets/images/tasarla-gelistir/itobot-meb-2026.jpg" alt={text("İTOBOT takımı, Tasarla Geliştir yarışmasının ardından robotu ve ödülleriyle Bayrampaşa İlçe Millî Eğitim Müdürlüğü ziyaretinde", "ITOBOT with their robot and awards during a visit to the Bayrampaşa District Directorate of National Education after the Design & Develop competition")} loading="lazy" width={1090} height={614} className="h-auto w-full"/><figcaption className="bg-card/40 px-4 py-3 text-xs leading-6 text-muted-foreground">{text("Tasarla Geliştir yarışması sonrası takımımız, robotumuz ve ödüllerimiz. Fotoğraf: Bayrampaşa İlçe Millî Eğitim Müdürlüğü, 11 Şubat 2026.", "Our team, robot and awards after the Design & Develop competition. Photo: Bayrampaşa District Directorate of National Education, 11 February 2026.")} <a href="https://bayrampasa.meb.gov.tr/www/itobot-takimindan-robot-yarismasinda-buyuk-basari/icerik/1550/tr" target="_blank" rel="noreferrer" className="text-blue-400 underline underline-offset-4">{text("Haberi oku", "Read the story")}</a></figcaption></figure></div>
      </section>

      <section aria-labelledby="tg-journey-heading" className="border-t border-primary/20 pt-12">
        <p className={`${label} mb-3`}>04 / {text("KATILIMLARIMIZ VE BAŞARILARIMIZ", "OUR PARTICIPATION AND ACHIEVEMENTS")}</p><h2 id="tg-journey-heading" className={heading}>{text("İki katılımdan biriken deneyim", "Experience from two appearances")}</h2><p className={`${copy} mt-4 max-w-3xl`}>{text("Saha performansını, tasarımımızı ve takım iletişimini birlikte geliştirdiğimiz yarışma yolculuğumuz.", "Our competition journey brings field performance, design and team communication together.")}</p>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">{page.timeline.map((item,i)=><article key={item.title} className="overflow-hidden rounded-2xl border border-primary/20 bg-card/45"><div className="flex items-center justify-between border-b border-primary/15 px-6 py-4"><span className={`${label} tracking-wider`}>{text("KATILIM", "APPEARANCE")} 0{i+1}</span><Trophy className="h-5 w-5 text-blue-400" aria-hidden="true"/></div><div className="p-6 sm:p-8"><h3 className="mb-3 text-2xl font-bold">{item.title}</h3><p className={copy}>{item.summary}</p><ul className="mt-6 space-y-0">{item.achievements.map(achievement=><li key={achievement} className="flex items-start gap-3 border-t border-primary/15 py-4 text-base font-medium"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-blue-400" aria-hidden="true"/>{achievement}</li>)}</ul></div></article>)}</div>
      </section>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-5 border-y border-primary/20 py-7"><div><h2 className="mb-2 text-xl font-bold">{text("Yeni fikirler, birlikte gelişir.", "New ideas develop together.")}</h2><p className="text-sm text-muted-foreground">{text("Takım çalışmalarımızı ve projelerimizi keşfet.", "Explore our team’s work and projects.")}</p></div><Link to={localizedPath(appRoutes.projects)} className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400">{messages.navbar.links.projects}<ArrowRight size={16}/></Link></div>
      <p className="mt-6 text-xs leading-7 text-muted-foreground">{text("Yarışma hakkında kaynak:", "Competition source:")} <a href={officialUrl} target="_blank" rel="noreferrer" className="underline underline-offset-4">{text("İstanbul İl Millî Eğitim Müdürlüğü · Tasarla Geliştir Robot Yarışması", "İstanbul Provincial Directorate of National Education · Design & Develop Robot Competition")}</a></p>
    </div>
  </article>;
}
