import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, Brain, Compass, Footprints, Sparkles, Target } from "lucide-react";

import { AdmissionCta, IllustrativePhoto, PageIntro, SiteLayout } from "@/components/school-shared";
import { learningApproach, learningPagePhotos, toddlerDiscoveryShowcase } from "@/lib/school";

export const Route = createFileRoute("/learning")({
  head: () => ({
    meta: [
      { title: "Learning Approach | Maple Minis Canadian School" },
      { name: "description", content: "Discover the hands-on, experiential and play-based teaching practices at Maple Minis Canadian School in Bathinda." },
      { property: "og:title", content: "Learning at Maple Minis Canadian School" },
      { property: "og:description", content: "CBSE-aligned learning blended with Canadian and American play-based teaching practices." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LearningPage,
});

function LearningPage() {
  return (
    <SiteLayout currentPage="learning">
      <PageIntro
        eyebrow="Learning approach"
        title="Learning beyond the classroom."
        description="Maple Minis blends CBSE-aligned education with Canadian and American play-based teaching practices, shaped around exploration and participation."
        image={learningPagePhotos.intro.image}
        alt={learningPagePhotos.intro.alt}
        imageClassName="learning-intro-frame"
        isRealPhoto
      />
      <section className="section-block">
        <div className="site-container">
          <div className="approach-feature">
            <div className="content-copy">
              <p className="eyebrow"><BookOpen size={14} aria-hidden="true" /> Learning by doing</p>
              <h2>Ideas are easier to discover when little hands can explore.</h2>
              <p>The school’s approach includes hands-on and experiential learning, creative role-play and practical activities. Canadian and American teaching practices are part of the approach; no institutional affiliation is implied.</p>
            </div>
            <IllustrativePhoto
              image={learningPagePhotos.approach.image}
              alt={learningPagePhotos.approach.alt}
              className="approach-photo learning-approach-frame"
              isRealPhoto
            />
          </div>
          <div className="approach-list">
            {learningApproach.map((item) => (
              <article className="approach-item" key={item.name}>
                <Sparkles className="mt-1 shrink-0 text-primary" size={18} aria-hidden="true" />
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section-block section-cream">
        <div className="site-container">
          <div className="section-intro toddler-showcase-intro">
            <p className="eyebrow">Everyday discovery</p>
            <h2>
              Daily New <span className="toddler-accent-red">Fun</span>{" "}
              <span className="toddler-accent-gold">Theme-Based</span>{" "}
              <span className="toddler-accent-teal">Activities</span> for Toddlers
            </h2>
            <p>Playful guided movement trails and theme-based routines designed to nurture confident early milestones.</p>
          </div>
          <div className="toddler-triptych">
            {toddlerDiscoveryShowcase.photos.map((photo) => (
              <figure className="toddler-photo-card" key={photo.alt}>
                <img src={photo.image} alt={photo.alt} loading="lazy" />
              </figure>
            ))}
          </div>
          <div className="toddler-enhance-wrap">
            <span className="toddler-enhance-pill">that Enhance Their</span>
          </div>
          <div className="toddler-benefits-grid">
            {toddlerDiscoveryShowcase.benefits.map((benefit, index) => {
              const Icon = [Footprints, Target, Brain, Compass][index] ?? Sparkles;
              return (
                <div className="toddler-benefit-card" key={benefit.title}>
                  <span className={`toddler-benefit-badge toddler-tone-${benefit.tone}`} aria-hidden="true">
                    <Icon size={24} strokeWidth={2.1} />
                  </span>
                  <strong>{benefit.title}</strong>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <AdmissionCta />
    </SiteLayout>
  );
}