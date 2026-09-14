import { useState, type ChangeEvent, type FormEvent } from "react";
import { Instagram, Mail, MapPin, Phone, Send } from "lucide-react";
import { motion } from "motion/react";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { useTranslations } from "@/i18n/I18nProvider";

const detailIcons = [MapPin, Mail, Phone] as const;
const mapsUrl = "https://maps.app.goo.gl/243Z32KNudAgtvux6";
const mapsEmbedUrl =
  "https://www.google.com/maps?q=41.0356453,28.917206&z=17&output=embed";
const instagramUrl = "https://www.instagram.com/teamitobot/";
const primaryEmail = "itobot6038@gmail.com";
const secondaryEmail = "info@team6038.com";

export function Contact() {
  const { messages } = useTranslations();
  const contact = messages.contact;
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange =
    (field: keyof typeof formData) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFormData((current) => ({ ...current, [field]: event.target.value }));
    };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const fullName = `${formData.firstName} ${formData.lastName}`.trim();
    const mailSubject = formData.subject || "Website Contact Form";
    const bodyLines = [
      `Name: ${fullName || "-"}`,
      `Email: ${formData.email || "-"}`,
      "",
      "Message:",
      formData.message || "-",
    ];

    window.location.href = `mailto:${secondaryEmail}?subject=${encodeURIComponent(
      mailSubject,
    )}&body=${encodeURIComponent(bodyLines.join("\n"))}`;
  };

  return (
    <section className="bg-background py-24 pt-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-5xl">
          <div className="grid gap-16 md:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="mb-6 font-hero text-2xl font-bold italic leading-tight sm:text-3xl md:text-4xl lg:text-5xl">
                {contact.title}{" "}
                <span className="text-primary">{contact.highlight}</span>
              </h2>
              <p className="mb-12 text-lg text-muted-foreground">
                {contact.description}
              </p>

              <div className="space-y-8">
                {contact.details.map((detail, index) => {
                  const Icon = detailIcons[index] ?? Mail;

                  return (
                    <div key={detail.title} className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="text-lg font-bold">{detail.title}</h4>
                        {index === 1 ? (
                          <div className="flex flex-wrap gap-x-2 text-muted-foreground">
                            <a
                              href={`mailto:${primaryEmail}`}
                              className="transition-colors hover:text-primary"
                            >
                              {primaryEmail}
                            </a>
                            <span>&bull;</span>
                            <a
                              href={`mailto:${secondaryEmail}`}
                              className="transition-colors hover:text-primary"
                            >
                              {secondaryEmail}
                            </a>
                          </div>
                        ) : (
                          <p className="text-muted-foreground">{detail.value}</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-10 overflow-hidden rounded-2xl border border-primary/10 bg-secondary/20 p-3">
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mb-4 flex items-center gap-4 rounded-xl border border-primary/10 bg-background/60 p-4 transition-colors hover:border-primary/30"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/15 bg-background text-primary">
                    <Instagram className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                      Instagram
                    </p>
                    <p className="font-medium text-white">@teamitobot</p>
                  </div>
                </a>

                <div className="mb-4 px-2 pt-2">
                  <h3 className="text-lg font-bold">{contact.mapTitle}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {contact.mapDescription}
                  </p>
                </div>
                <div className="overflow-hidden rounded-xl border border-primary/10">
                  <iframe
                    src={mapsEmbedUrl}
                    title={contact.mapTitle}
                    className="h-[280px] w-full"
                    style={{ border: 0 }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex text-sm font-medium text-primary transition-colors hover:text-primary/80"
                >
                  {contact.mapLinkLabel}
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl border border-primary/10 bg-secondary/20 p-8"
            >
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">
                      {contact.form.firstNameLabel}
                    </label>
                    <Input
                      value={formData.firstName}
                      onChange={handleChange("firstName")}
                      placeholder={contact.form.firstNamePlaceholder}
                      className="border-primary/10 bg-background focus:border-primary"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">
                      {contact.form.lastNameLabel}
                    </label>
                    <Input
                      value={formData.lastName}
                      onChange={handleChange("lastName")}
                      placeholder={contact.form.lastNamePlaceholder}
                      className="border-primary/10 bg-background focus:border-primary"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    {contact.form.emailLabel}
                  </label>
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={handleChange("email")}
                    placeholder={contact.form.emailPlaceholder}
                    className="border-primary/10 bg-background focus:border-primary"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    {contact.form.subjectLabel}
                  </label>
                  <Input
                    value={formData.subject}
                    onChange={handleChange("subject")}
                    placeholder={contact.form.subjectPlaceholder}
                    className="border-primary/10 bg-background focus:border-primary"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    {contact.form.messageLabel}
                  </label>
                  <Textarea
                    value={formData.message}
                    onChange={handleChange("message")}
                    placeholder={contact.form.messagePlaceholder}
                    className="min-h-[150px] border-primary/10 bg-background focus:border-primary"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  {contact.form.submit} <Send className="h-4 w-4" />
                </Button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
