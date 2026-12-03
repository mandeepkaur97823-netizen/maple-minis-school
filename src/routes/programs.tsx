import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CircleHelp } from "lucide-react";

import { Button } from "@/components/ui/button";
import { AdmissionCta, IllustrativePhoto, PageIntro, SiteLayout } from "@/components/school-shared";
import { programs, programsIntroPhoto } from "@/lib/school";

export const Route = createFileRoute("/programs")({
  head: () => ({
    meta: [
      { title: "Preschool Programs | Maple Minis Canadian School" },
      { name: "description", content: "Explore Toddlers, Pre-Nursery, Nursery, LKG, UKG and Daycare at Maple Minis Canadian School in Bathinda." },
      { property: "og:title", content: "Programs at Maple Minis Canadian School" },
      { property: "og:description", content: "Early-learning options for families in Bathinda, Punjab." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProgramsPage,
});

function ProgramsPage() {
  return (
    <SiteLayout currentPage="programs">
      <PageIntro
        eyebrow="Our programs"
        title="A learning journey for every little one."
        description="Explore the early-learning programs offered at Maple Minis. Age eligibility, fees, admission requirements and schedules are confirmed directly with the school."
        image={programsIntroPhoto.image}
        alt={programsIntroPhoto.alt}
        imageClassName="programs-intro-frame"
        isRealPhoto
      />
      <section className="section-block">
        <div className="site-container program-detail-list">
          {programs.map((program) => (
            <article className="program-detail" id={program.slug} key={program.slug}>
              <IllustrativePhoto
                image={program.image}
                alt={program.isRealPhoto ? program.alt : `${program.alt}; illustrative image, not a school photograph`}
                isRealPhoto={program.isRealPhoto}
              />
              <div className="program-detail-copy">
                <p className="eyebrow">Program {program.index}</p>
                <h2>{program.name}</h2>
                <p>{program.summary}</p>
                <p className="detail-note">Ask the school about age eligibility, availability, fees and program timings before applying.</p>
                <Button asChild variant="link" className="mt-2 h-auto px-0 text-base">
                  <Link to="/contact" hash="enquiry-form">Enquire about {program.name} <ArrowRight aria-hidden="true" /></Link>
                </Button>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="section-block section-cream">
        <div className="site-container">
          <div className="section-intro">
            <p className="eyebrow"><CircleHelp size={14} aria-hidden="true" /> Have a question?</p>
            <h2>We can help you find out more.</h2>
            <p>Program details are best discussed directly with the school.</p>
          </div>
          <div className="flex justify-center">
            <Button asChild className="cta-button"><Link to="/contact">Contact Maple Minis <ArrowRight aria-hidden="true" /></Link></Button>
          </div>
        </div>
      </section>
      <AdmissionCta />
    </SiteLayout>
  );
}