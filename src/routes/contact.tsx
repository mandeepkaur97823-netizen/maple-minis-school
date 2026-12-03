import { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Instagram, MapPin, MessageCircle, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { EnquiryForm } from "@/components/enquiry-form";
import { AdmissionCta, HoursList, PageIntro, SiteLayout } from "@/components/school-shared";
import { contactIntroPhoto, directionsUrl, mapEmbedUrl, school, whatsappUrl } from "@/lib/school";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Maple Minis Canadian School | Bathinda" },
      { name: "description", content: "Call, WhatsApp or find Maple Minis Canadian School at Jujhar, Ajit Road, Bathinda. View weekly hours and send an enquiry." },
      { property: "og:title", content: "Contact Maple Minis Canadian School" },
      { property: "og:description", content: "Get in touch with Maple Minis in Bathinda, Punjab." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  useEffect(() => {
    if (window.location.hash !== "#enquiry-form") return;
    const form = document.getElementById("enquiry-form");
    if (!form) return;
    const raf = window.requestAnimationFrame(() => {
      form.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  return (
    <SiteLayout currentPage="contact">
      <PageIntro
        eyebrow="Contact Maple Minis"
        title="Let’s talk about your child’s next little step."
        description="Call, message or visit Maple Minis Canadian School in Bathinda to ask about programs and admissions."
        image={contactIntroPhoto.image}
        alt={contactIntroPhoto.alt}
        imageClassName="contact-intro-frame"
        isRealPhoto
      />
      <section className="section-block">
        <div className="site-container contact-grid">
          <div>
            <div className="contact-info-list">
              <div className="contact-info-item">
                <Phone aria-hidden="true" />
                <div><h3>Call the school</h3><a href={`tel:${school.phoneHref}`}>{school.phoneDisplay}</a></div>
              </div>
              <div className="contact-info-item">
                <MessageCircle aria-hidden="true" />
                <div><h3>WhatsApp</h3><a href={whatsappUrl} target="_blank" rel="noreferrer">Start a WhatsApp enquiry</a></div>
              </div>
              {school.instagramUrl ? (
                <div className="contact-info-item">
                  <Instagram aria-hidden="true" />
                  <div><h3>Instagram</h3><a href={school.instagramUrl} target="_blank" rel="noreferrer">@mapleminisbathinda</a></div>
                </div>
              ) : null}
              <div className="contact-info-item">
                <MapPin aria-hidden="true" />
                <div><h3>Visit us</h3><p>{school.address}</p></div>
              </div>
            </div>
            <div className="mt-8">
              <h2 className="mb-2 text-xl font-extrabold text-brand-navy">Weekly operating hours</h2>
              <HoursList compact />
            </div>
            <div className="contact-actions">
              <Button asChild className="cta-button"><a href={directionsUrl} target="_blank" rel="noreferrer">Get directions <ArrowRight aria-hidden="true" /></a></Button>
              <Button asChild variant="outline" className="cta-button"><a href={`tel:${school.phoneHref}`}>Call now <Phone aria-hidden="true" /></a></Button>
            </div>
          </div>
          <EnquiryForm />
        </div>
      </section>
      <section className="section-block section-tint">
        <div className="site-container">
          <div className="section-intro">
            <p className="eyebrow">Find us in Bathinda</p>
            <h2>Visit Maple Minis Canadian School</h2>
            <p>{school.address}</p>
          </div>
          <iframe
            className="map-frame"
            src={mapEmbedUrl}
            title={`Map showing ${school.name} at ${school.address}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
      <AdmissionCta />
    </SiteLayout>
  );
}