import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, House, Snowflake, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { AdmissionCta, IllustrativePhoto, PageIntro, SectionIntro, SiteLayout } from "@/components/school-shared";
import { confirmedFacilities, facilitiesIntroPhoto, facilitiesSpacePhotos } from "@/lib/school";

export const Route = createFileRoute("/facilities")({
  head: () => ({
    meta: [
      { title: "Facilities | Maple Minis Canadian School, Bathinda" },
      { name: "description", content: "Explore the confirmed learning spaces and daycare options at Maple Minis Canadian School in Bathinda." },
      { property: "og:title", content: "Facilities at Maple Minis Canadian School" },
      { property: "og:description", content: "A comfortable setting for learning, indoor activities and play." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: FacilitiesPage,
});

function FacilitiesPage() {
  const facilityIcons = [Snowflake, Sparkles, House, House];

  return (
    <SiteLayout currentPage="facilities">
      <PageIntro
        eyebrow="Our spaces"
        title="A comfortable space to learn and play."
        description="Maple Minis offers a structured, child-friendly environment with classroom and indoor activity spaces."
        image={facilitiesIntroPhoto.image}
        alt={facilitiesIntroPhoto.alt}
        isRealPhoto
      />
      <section className="section-block">
        <div className="site-container">
          <SectionIntro eyebrow="Confirmed facilities" title="Room to learn, play and explore." description="These are the facilities and options confirmed by the school." />
          <div className="facility-list">
            {confirmedFacilities.map((facility, index) => {
              const Icon = facilityIcons[index] ?? House;
              return (
                <div className="facility-row" key={facility}>
                  <Icon size={20} aria-hidden="true" />
                  <span>{facility}</span>
                </div>
              );
            })}
          </div>
          <div className="facility-photo-grid mt-10">
            {facilitiesSpacePhotos.map((photo) => (
              <IllustrativePhoto key={photo.alt} image={photo.image} alt={photo.alt} isRealPhoto />
            ))}
          </div>
        </div>
      </section>
      <section className="section-block section-tint">
        <div className="site-container flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
          <div>
            <p className="eyebrow">Questions about a space?</p>
            <h2 className="max-w-[22ch] text-3xl font-extrabold text-brand-navy">Ask us about the details that matter to your family.</h2>
          </div>
          <Button asChild className="cta-button"><a href="/contact">Contact the school <ArrowRight aria-hidden="true" /></a></Button>
        </div>
      </section>
      <AdmissionCta />
    </SiteLayout>
  );
}